'use client'
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts'

interface DataPoint {
  date: string
  responses: number
}

export default function ResponseTrendChart({ data }: { data: DataPoint[] }) {
  if (!data || data.length === 0) {
    return (
      <div className="flex items-center justify-center h-48 text-muted text-sm">
        No response data yet
      </div>
    )
  }

  return (
    <ResponsiveContainer width="100%" height={220}>
      <LineChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#d4cda8" />
        <XAxis dataKey="date" tick={{ fontSize: 12, fill: '#41431B' }} />
        <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: '#41431B' }} />
        <Tooltip
          contentStyle={{
            backgroundColor: '#E3DBBB',
            border: '1px solid #d4cda8',
            borderRadius: '8px',
            fontSize: 12,
          }}
        />
        <Line
          type="monotone"
          dataKey="responses"
          stroke="#41431B"
          strokeWidth={2.5}
          dot={{ fill: '#AEB784', r: 4 }}
          activeDot={{ r: 6, fill: '#41431B' }}
        />
      </LineChart>
    </ResponsiveContainer>
  )
}
