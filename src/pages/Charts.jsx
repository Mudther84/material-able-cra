import React from 'react'
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts'
import PageHeader from '../components/PageHeader.jsx'
import './Charts.css'

const revenueData = [
  { name: 'Jan', revenue: 42 },
  { name: 'Feb', revenue: 58 },
  { name: 'Mar', revenue: 45 },
  { name: 'Apr', revenue: 67 },
  { name: 'May', revenue: 72 },
  { name: 'Jun', revenue: 85 },
  { name: 'Jul', revenue: 61 },
  { name: 'Aug', revenue: 78 },
  { name: 'Sep', revenue: 90 },
  { name: 'Oct', revenue: 83 },
  { name: 'Nov', revenue: 95 },
  { name: 'Dec', revenue: 110 }
]

const trafficData = [
  { name: 'Direct', value: 35 },
  { name: 'Organic', value: 28 },
  { name: 'Social', value: 22 },
  { name: 'Referral', value: 15 }
]
const TRAFFIC_COLORS = ['#1565c0', '#43a047', '#e53935', '#ff9800']

const visitorsData = [
  { day: 'Mon', visitors: 320, unique: 180 },
  { day: 'Tue', visitors: 480, unique: 290 },
  { day: 'Wed', visitors: 560, unique: 340 },
  { day: 'Thu', visitors: 420, unique: 260 },
  { day: 'Fri', visitors: 680, unique: 410 },
  { day: 'Sat', visitors: 750, unique: 480 },
  { day: 'Sun', visitors: 590, unique: 350 }
]

const salesData = [
  { name: 'Electronics', sales: 850 },
  { name: 'Clothing', sales: 620 },
  { name: 'Food', sales: 430 },
  { name: 'Books', sales: 290 },
  { name: 'Sports', sales: 510 }
]

export default function Charts() {
  return (
    <>
      <PageHeader title="Charts" subtitle="Visual data insights" />
      <div className="charts-content">
        <div className="charts-grid">
          <div className="chart-card">
            <div className="chart-title">Monthly Revenue ($K)</div>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="var(--text-3)" />
                <YAxis tick={{ fontSize: 11 }} stroke="var(--text-3)" />
                <Tooltip />
                <Bar dataKey="revenue" fill="#1976d2" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="chart-card">
            <div className="chart-title">Traffic Sources</div>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={trafficData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={75}
                  label={(entry) => `${entry.name} ${entry.value}%`}
                >
                  {trafficData.map((entry, index) => (
                    <Cell key={entry.name} fill={TRAFFIC_COLORS[index]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="chart-card">
            <div className="chart-title">Weekly Visitors</div>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={visitorsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="day" tick={{ fontSize: 11 }} stroke="var(--text-3)" />
                <YAxis tick={{ fontSize: 11 }} stroke="var(--text-3)" />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Line type="monotone" dataKey="visitors" stroke="#1976d2" strokeWidth={2} dot={{ r: 3 }} />
                <Line
                  type="monotone"
                  dataKey="unique"
                  stroke="#43a047"
                  strokeWidth={2}
                  strokeDasharray="5 3"
                  dot={{ r: 3 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="chart-card">
            <div className="chart-title">Sales by Category</div>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={salesData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis type="number" tick={{ fontSize: 11 }} stroke="var(--text-3)" />
                <YAxis dataKey="name" type="category" tick={{ fontSize: 11 }} stroke="var(--text-3)" width={70} />
                <Tooltip />
                <Bar dataKey="sales" fill="#6a1b9a" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </>
  )
}
