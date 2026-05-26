'use client'
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell } from 'recharts'

interface RatingItem {
  rating: number
  count: number
}

export default function RatingDistributionChart({ data }: { data: RatingItem[] }) {
  const colors = ['#d4cda8', '#c9c49e', '#AEB784', '#7d9c55', '#41431B']

  if (!data || data.length === 0) {
    return (
      <div className="flex items-center justify-center h-48 text-muted text-sm">
        No rating data yet
      </div>
    )
  }

  return (
    <ResponsiveContainer width="100%" height={200}>
      <BarChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#d4cda8" />
        <XAxis
          dataKey="rating"
          tick={{ fontSize: 12, fill: '#41431B' }}
          tickFormatter={(v) => `⭐ ${v}`}
        />
        <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: '#41431B' }} />
        <Tooltip
          contentStyle={{
            backgroundColor: '#E3DBBB',
            border: '1px solid #d4cda8',
            borderRadius: '8px',
            fontSize: 12,
          }}
          formatter={(v: any) => [v as number, 'Responses']}
        />
        <Bar dataKey="count" radius={[6, 6, 0, 0]}>
          {data.map((_, i) => (
            <Cell key={i} fill={colors[i % colors.length]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}
