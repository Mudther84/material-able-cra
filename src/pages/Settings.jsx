import React, { useState } from 'react'
import PageHeader from '../components/PageHeader.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import './Settings.css'

const TABS = [
  { id: 'appearance', label: '🎨 Appearance' },
  { id: 'notifications', label: '🔔 Notifications' },
  { id: 'privacy', label: '🔒 Privacy' },
  { id: 'account', label: '👤 Account' }
]

export default function Settings() {
  const { user, updateUser } = useAuth()
  const [activeTab, setActiveTab] = useState('appearance')
  const [name, setName] = useState(`${user.firstName} ${user.lastName}`)
  const [email, setEmail] = useState(user.email)
  const [bio, setBio] = useState('')
  const [saved, setSaved] = useState(false)

  const [toggles, setToggles] = useState({
    compact: false,
    emailNotif: true,
    pushNotif: true,
    newMemberAlert: false,
    weeklyReports: true,
    profileVisibility: true,
    activityStatus: false,
    twoFactor: false
  })

  const toggle = (key) => setToggles((t) => ({ ...t, [key]: !t[key] }))

  const handleSave = (e) => {
    e.preventDefault()
    const [firstName, ...rest] = name.split(' ')
    updateUser({ firstName, lastName: rest.join(' '), email })
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  return (
    <>
      <PageHeader title="Settings" subtitle="Customize your experience" />
      <div className="settings-content">
        <div className="settings-grid">
          <div className="settings-nav">
            {TABS.map((tab) => (
              <div
                key={tab.id}
                className={`settings-nav-item ${activeTab === tab.id ? 'settings-nav-active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </div>
            ))}
          </div>

          <div className="settings-panel">
            {activeTab === 'appearance' && (
              <>
                <div className="settings-group-title">Layout</div>
                <ToggleRow
                  label="Compact Sidebar"
                  sub="Reduce sidebar width"
                  checked={toggles.compact}
                  onChange={() => toggle('compact')}
                />
                <p style={{ fontSize: 11, color: 'var(--text-3)', marginTop: 12 }}>
                  Tip: use the 🌙 / ☀️ button in the header to switch dark mode.
                </p>
              </>
            )}

            {activeTab === 'notifications' && (
              <>
                <div className="settings-group-title">Notification Preferences</div>
                <ToggleRow
                  label="Email Notifications"
                  sub="Get updates via email"
                  checked={toggles.emailNotif}
                  onChange={() => toggle('emailNotif')}
                />
                <ToggleRow
                  label="Push Notifications"
                  sub="Browser push alerts"
                  checked={toggles.pushNotif}
                  onChange={() => toggle('pushNotif')}
                />
                <ToggleRow
                  label="New Member Alerts"
                  sub="When someone joins"
                  checked={toggles.newMemberAlert}
                  onChange={() => toggle('newMemberAlert')}
                />
                <ToggleRow
                  label="Weekly Reports"
                  sub="Summary every Monday"
                  checked={toggles.weeklyReports}
                  onChange={() => toggle('weeklyReports')}
                />
              </>
            )}

            {activeTab === 'privacy' && (
              <>
                <div className="settings-group-title">Privacy Settings</div>
                <ToggleRow
                  label="Profile Visibility"
                  sub="Show profile to team members"
                  checked={toggles.profileVisibility}
                  onChange={() => toggle('profileVisibility')}
                />
                <ToggleRow
                  label="Activity Status"
                  sub="Show online status"
                  checked={toggles.activityStatus}
                  onChange={() => toggle('activityStatus')}
                />
                <ToggleRow
                  label="Two-Factor Auth"
                  sub="Extra account security"
                  checked={toggles.twoFactor}
                  onChange={() => toggle('twoFactor')}
                />
              </>
            )}

            {activeTab === 'account' && (
              <form onSubmit={handleSave}>
                <div className="settings-group-title">Account Settings</div>
                <div className="settings-form-row">
                  <div className="settings-field">
                    <label>Display Name</label>
                    <input value={name} onChange={(e) => setName(e.target.value)} />
                  </div>
                  <div className="settings-field">
                    <label>Email</label>
                    <input value={email} onChange={(e) => setEmail(e.target.value)} />
                  </div>
                </div>
                <div className="settings-field" style={{ marginBottom: 12 }}>
                  <label>Bio</label>
                  <textarea
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    placeholder="Short bio..."
                  />
                </div>
                <div style={{ display: 'flex', gap: 9 }}>
                  <button type="submit" className="settings-save-btn">
                    Save Changes
                  </button>
                </div>
                {saved && <div className="settings-success">✓ Account updated successfully!</div>}
              </form>
            )}
          </div>
        </div>
      </div>
    </>
  )
}

function ToggleRow({ label, sub, checked, onChange }) {
  return (
    <div className="settings-row">
      <div>
        <div className="settings-label">{label}</div>
        <div className="settings-sub">{sub}</div>
      </div>
      <button
        className={`settings-toggle ${checked ? 'settings-toggle-on' : 'settings-toggle-off'}`}
        onClick={onChange}
        type="button"
      />
    </div>
  )
}
