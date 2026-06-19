import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { useMembers } from '../context/MembersContext.jsx'
import './Auth.css'

export default function Register() {
  const { register } = useAuth()
  const { addMember } = useMembers()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    role: '',
    city: '',
    password: '',
    confirmPassword: ''
  })
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const { firstName, lastName, email, password, confirmPassword, role, city } = form

    if (!firstName || !lastName || !email || !password) {
      setError('يرجى ملء جميع الحقول المطلوبة')
      return
    }
    if (password !== confirmPassword) {
      setError('كلمتا المرور غير متطابقتين')
      return
    }
    if (password.length < 6) {
      setError('كلمة المرور يجب أن تكون 6 أحرف على الأقل')
      return
    }

    const result = register({
      firstName,
      lastName,
      email,
      password,
      role: role || 'Member',
      city
    })

    if (result.success) {
      // This is what makes the registered data show up in the dashboard
      addMember({
        firstName,
        lastName,
        email,
        role: role || 'Member',
        city,
        status: 'Active',
        joined: new Date().toISOString().split('T')[0]
      })
      navigate('/dashboard')
    } else {
      setError(result.error)
    }
  }

  return (
    <div className="auth-bg">
      <div className="auth-box">
        <div className="auth-brand">
          <div className="auth-brand-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2">
              <path d="M12 2L2 7l10 5 10-5-10-5M2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
          </div>
          <span>Material Able</span>
        </div>

        <h2>إنشاء حساب جديد</h2>
        <p className="auth-sub">انضم إلينا اليوم</p>

        {error && <div className="auth-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-row-2">
            <div className="form-group">
              <label>الاسم الأول</label>
              <input
                type="text"
                name="firstName"
                placeholder="أحمد"
                value={form.firstName}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label>اسم العائلة</label>
              <input
                type="text"
                name="lastName"
                placeholder="محمد"
                value={form.lastName}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group">
            <label>البريد الإلكتروني</label>
            <input
              type="email"
              name="email"
              placeholder="example@email.com"
              value={form.email}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>المسمى الوظيفي</label>
            <input
              type="text"
              name="role"
              placeholder="مدير مبيعات"
              value={form.role}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>المدينة</label>
            <input
              type="text"
              name="city"
              placeholder="القاهرة"
              value={form.city}
              onChange={handleChange}
            />
          </div>

          <div className="form-row-2">
            <div className="form-group">
              <label>كلمة المرور</label>
              <input
                type="password"
                name="password"
                placeholder="••••••••"
                value={form.password}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label>تأكيد المرور</label>
              <input
                type="password"
                name="confirmPassword"
                placeholder="••••••••"
                value={form.confirmPassword}
                onChange={handleChange}
              />
            </div>
          </div>

          <button type="submit" className="auth-btn">
            إنشاء الحساب
          </button>
        </form>

        <p className="auth-link">
          لديك حساب؟ <Link to="/login">تسجيل الدخول</Link>
        </p>
      </div>
    </div>
  )
}
