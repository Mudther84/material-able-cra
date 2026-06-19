import React, { createContext, useContext, useState, useEffect } from 'react'

const MembersContext = createContext(null)

const INITIAL_MEMBERS = [
  {
    id: 1,
    firstName: 'Shirley',
    lastName: 'Hoe',
    email: 's.hoe@mail.com',
    role: 'Sales Executive',
    city: 'NY',
    status: 'Active',
    joined: '2024-01-10',
    amount: 78001,
    trend: 'down'
  },
  {
    id: 2,
    firstName: 'James',
    lastName: 'Alexander',
    email: 'j.alex@mail.com',
    role: 'Sales Executive',
    city: 'EL',
    status: 'Active',
    joined: '2024-02-15',
    amount: 89051,
    trend: 'up'
  },
  {
    id: 3,
    firstName: 'Nick',
    lastName: 'Xander',
    email: 'n.xander@mail.com',
    role: 'Sales Manager',
    city: 'EL',
    status: 'Pending',
    joined: '2024-03-20',
    amount: 89051,
    trend: 'up'
  }
]

export function MembersProvider({ children }) {
  const [members, setMembers] = useState(INITIAL_MEMBERS)

  useEffect(() => {
    const saved = localStorage.getItem('ma_members')
    if (saved) {
      try {
        setMembers(JSON.parse(saved))
      } catch (e) {
        // ignore
      }
    }
  }, [])

  const persist = (next) => {
    setMembers(next)
    localStorage.setItem('ma_members', JSON.stringify(next))
  }

  const addMember = (member) => {
    const next = [
      { ...member, id: Date.now(), amount: 0, trend: 'up' },
      ...members
    ]
    persist(next)
  }

  const removeMember = (id) => {
    persist(members.filter((m) => m.id !== id))
  }

  return (
    <MembersContext.Provider value={{ members, addMember, removeMember }}>
      {children}
    </MembersContext.Provider>
  )
}

export function useMembers() {
  const ctx = useContext(MembersContext)
  if (!ctx) throw new Error('useMembers must be used within MembersProvider')
  return ctx
}
