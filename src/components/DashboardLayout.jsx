import React, { useState, useEffect } from 'react'
import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import './DashboardLayout.css'

const NAV_ITEMS = [
  { section: 'Navigation', items: [{ to: '/dashboard', label: 'Dashboard', icon: 'grid' }] },
  { section: 'Analytics', items: [{ to: '/charts', label: 'Charts', icon: 'chart' }] },
  {
    section: 'Data',
    items: [
      { to: '/members', label: 'Members', icon: 'users' },
      { to: '/add-member', label: 'Add Member', icon: 'user-plus' }
    ]
  },
  {
    section: 'Account',
    items: [
      { to: '/profile', label: 'Profile', icon: 'user' },
      { to: '/settings', label: 'Settings', icon: 'settings' }
    ]
  }
]

const ICONS = {
  grid: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
    </svg>
  ),
  chart: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <line x1="18" y1="20" x2="18" y2="10" />
      <line x1="12" y1="20" x2="12" y2="4" />
      <line x1="6" y1="20" x2="6" y2="14" />
    </svg>
  ),
  users: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  'user-plus': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="8.5" cy="7" r="4" />
      <line x1="20" y1="8" x2="20" y2="14" />
      <line x1="23" y1="11" x2="17" y2="11" />
    </svg>
  ),
  user: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
    </svg>
  ),
  settings: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  )
}

const NOTIFICATIONS = [
  { title: 'تقرير جديد', msg: 'تقرير المبيعات الشهري جاهز', time: 'منذ 5 دقائق', type: 'b' },
  { title: 'مهمة مكتملة', msg: 'James أكمل تقرير Q3', time: 'منذ 23 دقيقة', type: 'g' },
  { title: 'تنبيه مهم', msg: 'انخفاض الاشتراكات 48%', time: 'منذ ساعة', type: 'r' },
  { title: 'عضو جديد', msg: 'Nick Xander انضم للفريق', time: 'منذ 3 ساعات', type: 'o' }
]

export default function DashboardLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [isDark, setIsDark] = useState(false)
  const [showNotif, setShowNotif] = useState(false)
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light')
  }, [isDark])

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(t)
  }, [])

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const initials = user
    ? ((user.firstName?.[0] || '') + (user.lastName?.[0] || '')).toUpperCase()
    : '?'
  const fullName = user ? `${user.firstName} ${user.lastName}` : ''

  return (
    <div className="dl-shell">
      <header className="dl-header">
        <div className="dl-brand">
          <div className="dl-brand-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2">
              <path d="M12 2L2 7l10 5 10-5-10-5M2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
          </div>
          Material Able
        </div>

        <div className="dl-center">
          <span className="dl-clock">{time.toLocaleTimeString()}</span>
        </div>

        <div className="dl-right">
          <button className="dl-icon-btn" onClick={() => setShowNotif(!showNotif)}>
            🔔<span className="dl-notif-dot" />
          </button>
          <button className="dl-icon-btn" onClick={() => setIsDark(!isDark)}>
            {isDark ? '☀️' : '🌙'}
          </button>
          <div className="dl-user-pill">
            <div className="dl-avatar">{initials}</div>
            <span>{fullName}</span>
          </div>
          <button className="dl-logout-btn" onClick={handleLogout}>
            خروج
          </button>

          {showNotif && (
            <div className="dl-notif-panel">
              <div className="dl-notif-head">
                <span>الإشعارات</span>
                <span className="dl-notif-clear">مسح الكل</span>
              </div>
              {NOTIFICATIONS.map((n, i) => (
                <div className="dl-notif-item" key={i}>
                  <div className={`dl-notif-icon dl-notif-${n.type}`}>●</div>
                  <div>
                    <div className="dl-notif-title">{n.title}</div>
                    <div className="dl-notif-msg">{n.msg}</div>
                    <div className="dl-notif-time">{n.time}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </header>

      <div className="dl-body">
        <aside className="dl-sidebar">
          <div className="dl-sidebar-user">
            <div className="dl-sidebar-avatar">{initials}</div>
            <div className="dl-sidebar-name">{fullName}</div>
            <div className="dl-sidebar-role">
              {user?.role}
              {user?.city ? `, ${user.city}` : ''}
            </div>
          </div>

          <div className="dl-search">
            <input type="text" placeholder="Search..." />
          </div>

          {NAV_ITEMS.map((group) => (
            <div key={group.section}>
              <div className="dl-nav-section">{group.section}</div>
              {group.items.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    'dl-nav-item' + (isActive ? ' dl-nav-item-active' : '')
                  }
                >
                  <span className="dl-nav-icon">{ICONS[item.icon]}</span>
                  {item.label}
                </NavLink>
              ))}
            </div>
          ))}
        </aside>

        <main className="dl-main">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
