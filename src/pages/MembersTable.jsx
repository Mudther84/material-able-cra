import React, { useState, useMemo } from 'react'
import PageHeader from '../components/PageHeader.jsx'
import { useMembers } from '../context/MembersContext.jsx'
import './MembersTable.css'

export default function MembersTable() {
  const { members, removeMember } = useMembers()
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    if (!search.trim()) return members
    const q = search.toLowerCase()
    return members.filter((m) =>
      `${m.firstName} ${m.lastName} ${m.email} ${m.role} ${m.city}`.toLowerCase().includes(q)
    )
  }, [members, search])

  const exportCSV = () => {
    let csv = 'First Name,Last Name,Email,Role,City,Status,Joined\n'
    members.forEach((m) => {
      csv += `${m.firstName},${m.lastName},${m.email},${m.role},${m.city || ''},${m.status},${m.joined}\n`
    })
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'members.csv'
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleDelete = (id, name) => {
    if (window.confirm(`Remove ${name}?`)) {
      removeMember(id)
    }
  }

  const badgeClass = (status) => {
    if (status === 'Active') return 'mt-badge-active'
    if (status === 'Inactive') return 'mt-badge-inactive'
    return 'mt-badge-pending'
  }

  return (
    <>
      <PageHeader title="Members Table" subtitle="Manage your team" breadcrumb="Table" />
      <div className="mt-content">
        <div className="mt-wrap">
          <div className="mt-top">
            <div className="mt-title">All Members ({filtered.length})</div>
            <input
              className="mt-search"
              type="text"
              placeholder="Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button className="mt-export-btn" onClick={exportCSV}>
              Export CSV
            </button>
          </div>

          <table>
            <thead>
              <tr>
                <th>Member</th>
                <th>Email</th>
                <th>Role</th>
                <th>City</th>
                <th>Status</th>
                <th>Joined</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((m) => {
                const initials = (
                  (m.firstName?.[0] || '') + (m.lastName?.[0] || '')
                ).toUpperCase()
                return (
                  <tr key={m.id}>
                    <td>
                      <div className="mt-member-cell">
                        <div className="mt-avatar">{initials}</div>
                        {m.firstName} {m.lastName}
                      </div>
                    </td>
                    <td>{m.email}</td>
                    <td>{m.role}</td>
                    <td>{m.city || '—'}</td>
                    <td>
                      <span className={`mt-badge ${badgeClass(m.status)}`}>{m.status}</span>
                    </td>
                    <td>{m.joined}</td>
                    <td>
                      <button
                        className="mt-del-btn"
                        onClick={() => handleDelete(m.id, `${m.firstName} ${m.lastName}`)}
                      >
                        ✕
                      </button>
                    </td>
                  </tr>
                )
              })}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} style={{ textAlign: 'center', padding: 24, color: 'var(--text-3)' }}>
                    No members found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}
