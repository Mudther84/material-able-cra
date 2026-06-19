import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

const DEMO_USER = {
  firstName: 'John',
  lastName: 'Doe',
  email: 'admin@test.com',
  password: '123456',
  role: 'Sales Executive',
  city: 'New York',
  joined: '2024-01-01'
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [registeredUsers, setRegisteredUsers] = useState([DEMO_USER])

  // Restore session on reload
  useEffect(() => {
    const saved = localStorage.getItem('ma_user')
    if (saved) {
      try {
        setUser(JSON.parse(saved))
      } catch (e) {
        localStorage.removeItem('ma_user')
      }
    }
    const savedUsers = localStorage.getItem('ma_registered_users')
    if (savedUsers) {
      try {
        setRegisteredUsers(JSON.parse(savedUsers))
      } catch (e) {
        // ignore
      }
    }
  }, [])

  const login = (email, password) => {
    const found = registeredUsers.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    )
    if (found) {
      setUser(found)
      localStorage.setItem('ma_user', JSON.stringify(found))
      return { success: true }
    }
    return { success: false, error: 'البريد الإلكتروني أو كلمة المرور غير صحيحة' }
  }

  const register = (data) => {
    const exists = registeredUsers.some(
      (u) => u.email.toLowerCase() === data.email.toLowerCase()
    )
    if (exists) {
      return { success: false, error: 'هذا البريد الإلكتروني مسجل بالفعل' }
    }
    const newUser = { ...data, joined: new Date().toISOString().split('T')[0] }
    const updated = [...registeredUsers, newUser]
    setRegisteredUsers(updated)
    localStorage.setItem('ma_registered_users', JSON.stringify(updated))
    setUser(newUser)
    localStorage.setItem('ma_user', JSON.stringify(newUser))
    return { success: true, user: newUser }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('ma_user')
  }

  const updateUser = (patch) => {
    const updated = { ...user, ...patch }
    setUser(updated)
    localStorage.setItem('ma_user', JSON.stringify(updated))
    const updatedList = registeredUsers.map((u) =>
      u.email === user.email ? updated : u
    )
    setRegisteredUsers(updatedList)
    localStorage.setItem('ma_registered_users', JSON.stringify(updatedList))
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
