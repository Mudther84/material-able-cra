import React from 'react'
import PageHeader from '../components/PageHeader.jsx'
import { useMembers } from '../context/MembersContext.jsx'
import './Dashboard.css'

const STATS = [
  { icon: '👤', value: '10K', label: 'Visitors', color: 'b' },
  { icon: '🔊', value: '100%', label: 'Volume', color: 'g' },
  { icon: '🔗', value: '1,000', label: 'Share', color: 'o' },
  { icon: '🌐', value: '600', label: 'Network', color: 'p' },
  { icon: '📄', value: '2,000+', label: 'Files', color: 'r' },
  { icon: '✉️', value: '120', label: 'Mails', color: 'c' },
  { icon: '📊', value: '350', label: 'Returns', color: 'pk' },
  { icon: '📶', value: '100%', label: 'Connections', color: 't' }
]

export default function Dashboard() {
  const { members } = useMembers()

  // Show the 4 most recently added/registered members on the dashboard
  const topMembers = members.slice(0, 4)

  return (
    <>
      <PageHeader title="Dashboard" subtitle="Welcome to Material Able" />

      <div className="dash-content">
        <div className="dash-stats-grid">
          {STATS.map((s) => (
            <div className="dash-stat-card" key={s.label}>
              <div className={`dash-stat-icon dash-icon-${s.color}`}>{s.icon}</div>
              <div>
                <div className="dash-stat-value">{s.value}</div>
                <div className="dash-stat-label">{s.label}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="dash-special-grid">
          <div className="dash-special-card dash-special-green">
            <div className="dash-special-icon">⭐</div>
            <div>
              <div className="dash-special-value">4000+</div>
              <div className="dash-special-label">Ratings Received</div>
            </div>
          </div>
          <div className="dash-special-card dash-special-blue">
            <div className="dash-special-icon">🏆</div>
            <div>
              <div className="dash-special-value">17</div>
              <div className="dash-special-label">Achievements</div>
            </div>
          </div>
        </div>

        <div className="dash-bottom-row">
          <div className="dash-card">
            <div className="dash-card-header">
              Member's Performance
              <span className="dash-card-menu">⋮</span>
            </div>
            <div>
              {topMembers.map((m, i) => {
                const initials = (
                  (m.firstName?.[0] || '') + (m.lastName?.[0] || '')
                ).toUpperCase()
                const isNew = i === 0 && members.length > 3
                return (
                  <div className="dash-member-row" key={m.id}>
                    <div className="dash-member-avatar">{initials}</div>
                    <div>
                      <div className="dash-member-name">
                        {m.firstName} {m.lastName}
                        {isNew && <span className="dash-new-badge">New</span>}
                      </div>
                      <div className="dash-member-role">
                        {m.role}
                        {m.city ? `, ${m.city}` : ''}
                      </div>
                    </div>
                    <div className="dash-member-amount">
                      ${m.amount?.toLocaleString() || '0'}{' '}
                      <span className={m.trend === 'up' ? 'dash-trend-up' : 'dash-trend-down'}>
                        {m.trend === 'up' ? '↑' : '↓'}
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="dash-right-stats">
            <div className="dash-mini-grid">
              <div className="dash-mini-card">
                <div className="dash-mini-title">Total Subscription</div>
                <div className="dash-mini-value dash-trend-down">↓ 7,652</div>
                <div className="dash-mini-change">48% From Last 24 Hours</div>
              </div>
              <div className="dash-mini-card">
                <div className="dash-mini-title">Order Status</div>
                <div className="dash-mini-value dash-trend-up">↑ 6,325</div>
                <div className="dash-mini-change">36% From Last 6 Months</div>
              </div>
            </div>
            <div className="dash-mini-grid">
              <div className="dash-colored-card dash-colored-red">
                <div className="dash-colored-pct">15%</div>
                <div className="dash-colored-value">489</div>
                <div className="dash-colored-label">Total Comment</div>
              </div>
              <div className="dash-colored-card dash-colored-green">
                <div className="dash-colored-pct">20%</div>
                <div className="dash-colored-value">$5,782</div>
                <div className="dash-colored-label">Income Status</div>
              </div>
            </div>
            <div className="dash-mini-grid">
              <div className="dash-mini-card">
                <div className="dash-mini-title">Unique Visitors</div>
                <div className="dash-mini-value dash-trend-down">↓ 652</div>
                <div className="dash-mini-change">36% From Last 6 Months</div>
              </div>
              <div className="dash-mini-card">
                <div className="dash-mini-title">Monthly Earnings</div>
                <div className="dash-mini-value dash-trend-up">↑ 5,963</div>
                <div className="dash-mini-change">36% From Last 6 Months</div>
              </div>
            </div>
          </div>
        </div>

        <div className="dash-card dash-progress-card">
          <div className="dash-progress-title">Project Overview</div>
          <div className="dash-progress-grid">
            <ProgressItem label="Published Project" value="532" change="+1.69%" pct={53} color="r" />
            <ProgressItem label="Completed Task" value="4,569" change="-0.5%" pct={70} color="b" negative />
            <ProgressItem label="Successful Task" value="89%" change="+0.99%" pct={89} color="g" />
            <ProgressItem label="Ongoing Project" value="365" change="+0.35%" pct={36} color="y" />
          </div>
        </div>
      </div>
    </>
  )
}

function ProgressItem({ label, value, change, pct, color, negative }) {
  return (
    <div className="dash-progress-item">
      <div className="dash-progress-label">{label}</div>
      <div className="dash-progress-value">
        {value}{' '}
        <span className={negative ? 'dash-trend-down' : 'dash-trend-up'} style={{ fontSize: 13 }}>
          {change}
        </span>
      </div>
      <div className="dash-progress-bar">
        <div className={`dash-progress-fill dash-pf-${color}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}
