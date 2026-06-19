import React, { useState } from 'react'
import PageHeader from '../components/PageHeader.jsx'
import { useMembers } from '../context/MembersContext.jsx'
import './AddMember.css'

const EMPTY = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  role: '',
  city: '',
  status: 'Active',
  department: 'Sales',
  notes: ''
}

export default function AddMember() {
  const { addMember } = useMembers()
  const [form, setForm] = useState(EMPTY)
  const [success, setSuccess] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.firstName || !form.email) {
      alert('Name and email are required')
      return
    }
    addMember({
      firstName: form.firstName,
      lastName: form.lastName,
      email: form.email,
      role: form.role || 'Member',
      city: form.city,
      status: form.status,
      joined: new Date().toISOString().split('T')[0]
    })
    setSuccess(true)
    setForm(EMPTY)
    setTimeout(() => setSuccess(false), 3000)
  }

  return (
    <>
      <PageHeader title="Add Member" subtitle="Register a new team member" />
      <div className="am-content">
        <form className="am-form-card" onSubmit={handleSubmit}>
          <div className="am-form-title">Member Information</div>

          <div className="am-form-row">
            <div className="am-field">
              <label>First Name *</label>
              <input name="firstName" value={form.firstName} onChange={handleChange} placeholder="First name" />
            </div>
            <div className="am-field">
              <label>Last Name</label>
              <input name="lastName" value={form.lastName} onChange={handleChange} placeholder="Last name" />
            </div>
          </div>

          <div className="am-form-row">
            <div className="am-field">
              <label>Email *</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="email@example.com"
              />
            </div>
            <div className="am-field">
              <label>Phone</label>
              <input name="phone" value={form.phone} onChange={handleChange} placeholder="+20 1xx xxx xxxx" />
            </div>
          </div>

          <div className="am-form-row">
            <div className="am-field">
              <label>Job Title</label>
              <input name="role" value={form.role} onChange={handleChange} placeholder="Sales Executive" />
            </div>
            <div className="am-field">
              <label>City</label>
              <input name="city" value={form.city} onChange={handleChange} placeholder="Cairo" />
            </div>
          </div>

          <div className="am-form-row">
            <div className="am-field">
              <label>Status</label>
              <select name="status" value={form.status} onChange={handleChange}>
                <option>Active</option>
                <option>Pending</option>
                <option>Inactive</option>
              </select>
            </div>
            <div className="am-field">
              <label>Department</label>
              <select name="department" value={form.department} onChange={handleChange}>
                <option>Sales</option>
                <option>Marketing</option>
                <option>Engineering</option>
                <option>HR</option>
                <option>Finance</option>
              </select>
            </div>
          </div>

          <div className="am-form-row am-form-row-full">
            <div className="am-field">
              <label>Notes</label>
              <textarea name="notes" value={form.notes} onChange={handleChange} placeholder="Additional notes..." />
            </div>
          </div>

          <div className="am-actions">
            <button type="submit" className="am-save-btn">
              Save Member
            </button>
            <button type="button" className="am-cancel-btn" onClick={() => setForm(EMPTY)}>
              Clear
            </button>
          </div>

          {success && (
            <div className="am-success">✓ Member added! Check the Members Table.</div>
          )}
        </form>
      </div>
    </>
  )
}
