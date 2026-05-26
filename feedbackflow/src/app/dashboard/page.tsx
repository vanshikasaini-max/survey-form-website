'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Plus, BarChart2, Trash2, ExternalLink, FileText, Clock } from 'lucide-react'
import Button from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import { formatRelative } from '@/lib/utils'

interface FormSummary {
  id: string
  title: string
  description?: string
  createdAt: string
  _count: { responses: number; questions: number }
}

export default function DashboardPage() {
  const [forms, setForms] = useState<FormSummary[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/forms')
      .then((r) => r.json())
      .then((data) => { setForms(Array.isArray(data) ? data : []); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  const deleteForm = async (id: string) => {
    if (!confirm('Delete this form and all its responses?')) return
    await fetch(`/api/forms/${id}`, { method: 'DELETE' })
    setForms((prev) => prev.filter((f) => f.id !== id))
  }

  const totalResponses = forms.reduce((s, f) => s + f._count.responses, 0)

  return (
    <div className="w-full max-w-7xl mx-auto space-y-8 pb-12">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold text-primary">Dashboard</h1>
          <p className="text-primary/60 mt-1">Manage your forms and view analytics</p>
        </div>
        <Link href="/dashboard/create">
          <Button size="md" className="gap-2">
            <Plus size={16} />
            New Form
          </Button>
        </Link>
      </motion.div>

      {/* Summary stats */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        {[
          { label: 'Total Forms', value: forms.length, icon: FileText },
          { label: 'Total Responses', value: totalResponses, icon: BarChart2 },
          { label: 'Avg Responses / Form', value: forms.length ? Math.round(totalResponses / forms.length) : 0, icon: Clock },
        ].map((stat) => (
          <Card key={stat.label} className="flex items-center gap-4">
            <div className="w-10 h-10 bg-secondary/20 rounded-xl flex items-center justify-center flex-shrink-0">
              <stat.icon size={18} className="text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-primary">{stat.value}</p>
              <p className="text-xs text-primary/50">{stat.label}</p>
            </div>
          </Card>
        ))}
      </motion.div>

      {/* Forms list */}
      {loading ? (
        <div className="flex justify-center py-16 text-muted">Loading…</div>
      ) : forms.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col items-center justify-center py-24 gap-4 text-center"
        >
          <div className="w-16 h-16 bg-card rounded-full flex items-center justify-center">
            <FileText size={28} className="text-muted" />
          </div>
          <p className="text-primary/60">No forms yet. Create your first one!</p>
          <Link href="/dashboard/create">
            <Button>Create Form</Button>
          </Link>
        </motion.div>
      ) : (
        <div className="grid gap-4">
          {forms.map((form, i) => (
            <motion.div
              key={form.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -2, boxShadow: '0 6px 24px rgba(65,67,27,0.1)' }}
              className="bg-card border border-border rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4 transition-shadow"
            >
              <div className="flex-1 min-w-0 w-full">
                <h3 className="font-semibold text-primary text-lg truncate">{form.title}</h3>
                {form.description && (
                  <p className="text-sm text-primary/50 truncate mt-0.5">{form.description}</p>
                )}
                <div className="flex flex-wrap items-center gap-2 sm:gap-3 mt-2">
                  <Badge>{form._count.questions} questions</Badge>
                  <Badge variant="green">{form._count.responses} responses</Badge>
                  <span className="text-[10px] sm:text-xs text-muted whitespace-nowrap">{formatRelative(form.createdAt)}</span>
                </div>
              </div>
              <div className="flex items-center gap-2 sm:ml-auto pt-2 sm:pt-0 border-t sm:border-t-0 border-border/20 w-full sm:w-auto flex-shrink-0">
                <Link
                  href={`/form/${form.id}`}
                  target="_blank"
                  className="flex-1 sm:flex-none p-2 rounded-lg text-muted hover:text-primary hover:bg-bg transition-colors flex items-center justify-center border sm:border-0 border-border"
                  title="Open public form"
                >
                  <ExternalLink size={16} />
                </Link>
                <Link
                  href={`/dashboard/analytics/${form.id}`}
                  className="flex-1 sm:flex-none p-2 rounded-lg text-muted hover:text-primary hover:bg-bg transition-colors flex items-center justify-center border sm:border-0 border-border"
                  title="View analytics"
                >
                  <BarChart2 size={16} />
                </Link>
                <button
                  onClick={() => deleteForm(form.id)}
                  className="flex-1 sm:flex-none p-2 rounded-lg text-muted hover:text-red-500 hover:bg-red-50 transition-colors flex items-center justify-center border sm:border-0 border-border"
                  title="Delete form"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
