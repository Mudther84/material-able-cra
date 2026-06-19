import React from 'react'
import PageHeader from '../components/PageHeader.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import './Profile.css'

export default function Profile() {
  const { user } = useAuth()
  const initials = ((user.firstName?.[0] || '') + (user.lastName?.[0] || '')).toUpperCase()
  const fullName = `${user.firstName} ${user.lastName}`

  return (
    <>
      <PageHeader title="My Profile" subtitle="Your account details" />
      <div className="profile-content">
        <div className="profile-grid">
          <div className="profile-card">
            <div className="profile-avatar">{initials}</div>
            <div className="profile-name">{fullName}</div>
            <div className="profile-role">{user.role}</div>
            <div className="profile-email">{user.email}</div>
            <div className="profile-stats">
              <div>
                <div className="profile-stat-val">24</div>
                <div className="profile-stat-label">Projects</div>
              </div>
              <div>
                <div className="profile-stat-val">89%</div>
                <div className="profile-stat-label">Success</div>
              </div>
              <div>
                <div className="profile-stat-val">17</div>
                <div className="profile-stat-label">Awards</div>
              </div>
            </div>
          </div>

          <div className="profile-detail-card">
            <div className="profile-detail-title">Account Details</div>
            <DetailRow label="Full Name" value={fullName} />
            <DetailRow label="Email" value={user.email} link />
            <DetailRow label="Job Title" value={user.role} />
            <DetailRow label="City" value={user.city || '—'} />
            <DetailRow label="Member Since" value={user.joined || '—'} />
            <DetailRow
              label="Status"
              value={<span className="profile-badge-active">Active</span>}
            />
          </div>
        </div>
      </div>
    </>
  )
}

function DetailRow({ label, value, link }) {
  return (
    <div className="profile-detail-row">
      <div className="profile-detail-label">{label}</div>
      <div className={`profile-detail-value ${link ? 'profile-detail-link' : ''}`}>{value}</div>
    </div>
  )
}
