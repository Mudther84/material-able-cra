import React from 'react'
import './PageHeader.css'

export default function PageHeader({ title, subtitle, breadcrumb }) {
  return (
    <div className="ph-hero">
      <h1>{title}</h1>
      <p>{subtitle}</p>
      <div className="ph-breadcrumb">🏠 › {breadcrumb || title}</div>
    </div>
  )
}
