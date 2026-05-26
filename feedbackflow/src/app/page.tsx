'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, BarChart2, Link2, Star, Zap } from 'lucide-react'
import Button from '@/components/ui/Button'
import LeavesBackground from '@/components/ui/LeavesBackground'

const features = [
  {
    icon: Zap,
    title: 'Build in seconds',
    desc: 'Drag questions, pick types, publish. No code required.',
  },
  {
    icon: Link2,
    title: 'Share a link',
    desc: 'Respondents fill your public form from any device.',
  },
  {
    icon: BarChart2,
    title: 'Visualise insights',
    desc: 'Real-time charts: response trends, rating distributions, averages.',
  },
  {
    icon: Star,
    title: 'Export to CSV',
    desc: 'Download all your data with one click.',
  },
]

export default function HomePage() {
  return (
    <div className="flex flex-col items-center text-center gap-16 py-12">
      <LeavesBackground />
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-2xl"
      >
        <span className="inline-flex items-center gap-2 px-3 py-1 bg-secondary/30 rounded-full text-xs font-semibold text-primary mb-6">
          <Zap size={12} className="text-primary" />
          Feedback, beautifully simple
        </span>
        <h1 className="text-5xl sm:text-6xl font-extrabold text-primary leading-tight tracking-tight mb-6">
          Collect feedback<br />
          <span className="text-secondary">that actually matters.</span>
        </h1>
        <p className="text-lg text-primary/60 mb-8 max-w-lg mx-auto">
          FeedbackFlow lets you build powerful surveys, share them instantly, and analyse the results with stunning visualisations.
        </p>
        <div className="flex items-center justify-center gap-3">
          <Link href="/dashboard/create">
            <Button size="lg" className="gap-2">
              Create your first form
              <ArrowRight size={18} />
            </Button>
          </Link>
          <Link href="/dashboard">
            <Button variant="ghost" size="lg">
              View Dashboard
            </Button>
          </Link>
        </div>
      </motion.div>

      {/* Features */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full"
      >
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 * i }}
            whileHover={{ y: -4 }}
            className="bg-card border border-border rounded-2xl p-5 text-left"
          >
            <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center mb-3">
              <f.icon size={20} className="text-primary" />
            </div>
            <h3 className="font-semibold text-primary mb-1">{f.title}</h3>
            <p className="text-sm text-primary/60">{f.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}
