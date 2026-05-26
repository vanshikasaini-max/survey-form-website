'use client'
import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { ArrowLeft, Download, Star } from 'lucide-react'
import Link from 'next/link'
import Button from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import dynamic from 'next/dynamic'

const ResponseTrendChart = dynamic(() => import('@/components/charts/ResponseTrendChart'), { ssr: false })
const RatingDistributionChart = dynamic(() => import('@/components/charts/RatingDistributionChart'), { ssr: false })

interface Analytics {
  formId: string
  totalResponses: number
  avgRating: number | null
  trend: { date: string; responses: number }[]
  ratingDist: { rating: number; count: number }[]
}

export default function FormAnalyticsPage() {
  const { formId } = useParams<{ formId: string }>()
  const router = useRouter()
  const [data, setData] = useState<Analytics | null>(null)
  const [formTitle, setFormTitle] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      fetch(`/api/analytics/${formId}`).then((r) => r.json()),
      fetch(`/api/forms/${formId}`).then((r) => r.json()),
    ]).then(([analytics, form]) => {
      setData(analytics)
      setFormTitle(form.title ?? 'Form Analytics')
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [formId])

  if (loading) {
    return <div className="flex justify-center py-32 text-muted text-sm">Loading analytics…</div>
  }

  if (!data) {
    return <div className="flex justify-center py-32 text-muted text-sm">Failed to load analytics</div>
  }

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div className="flex items-center gap-3">
          <Link href="/dashboard" className="text-muted hover:text-primary transition-colors">
            <ArrowLeft size={20} />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-primary">{formTitle}</h1>
            <p className="text-sm text-primary/60">Analytics Overview</p>
          </div>
        </div>
        <a href={`/api/export/${formId}`} download>
          <Button variant="ghost" size="sm" className="gap-1.5">
            <Download size={15} />
            Export CSV
          </Button>
        </a>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-2 sm:grid-cols-3 gap-4"
      >
        <Card className="text-center py-6">
          <p className="text-4xl font-extrabold text-primary">{data.totalResponses}</p>
          <p className="text-sm text-primary/50 mt-1">Total Responses</p>
        </Card>
        <Card className="text-center py-6">
          <p className="text-4xl font-extrabold text-primary">
            {data.avgRating !== null ? data.avgRating : '—'}
          </p>
          <p className="text-sm text-primary/50 mt-1">Avg Rating</p>
          {data.avgRating !== null && (
            <div className="flex items-center justify-center gap-0.5 mt-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star
                  key={s}
                  size={12}
                  className={s <= Math.round(data.avgRating!) ? 'fill-amber-400 text-amber-400' : 'text-muted'}
                />
              ))}
            </div>
          )}
        </Card>
        <Card className="text-center py-6 col-span-2 sm:col-span-1">
          <p className="text-4xl font-extrabold text-primary">{data.trend.length}</p>
          <p className="text-sm text-primary/50 mt-1">Active Days</p>
        </Card>
      </motion.div>

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card>
            <h3 className="font-semibold text-primary mb-4">Response Trend</h3>
            <ResponseTrendChart data={data.trend} />
          </Card>
        </motion.div>

        {data.ratingDist.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card>
              <h3 className="font-semibold text-primary mb-4">Rating Distribution</h3>
              <RatingDistributionChart data={data.ratingDist} />
            </Card>
          </motion.div>
        )}
      </div>

      {/* Public form links */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <Card>
          <h3 className="font-semibold text-primary mb-3">Share Form</h3>
          <div className="flex items-center gap-3">
            <input
              readOnly
              value={typeof window !== 'undefined' ? `${window.location.origin}/form/${formId}` : ''}
              className="flex-1 text-sm bg-bg border border-border rounded-xl px-4 py-2 text-primary/70 focus:outline-none"
            />
            <Button
              variant="secondary"
              size="sm"
              onClick={() => navigator.clipboard.writeText(`${window.location.origin}/form/${formId}`)}
            >
              Copy
            </Button>
          </div>
        </Card>
      </motion.div>
    </div>
  )
}
