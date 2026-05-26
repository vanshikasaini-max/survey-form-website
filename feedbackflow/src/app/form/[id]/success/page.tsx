'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { CheckCircle2 } from 'lucide-react'
import Button from '@/components/ui/Button'

export default function SuccessPage() {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center gap-6">
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 18 }}
        className="w-20 h-20 bg-secondary/30 rounded-full flex items-center justify-center"
      >
        <CheckCircle2 size={40} className="text-primary" />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
      >
        <h1 className="text-3xl font-bold text-primary mb-2">Thank you!</h1>
        <p className="text-primary/60 max-w-sm">
          Your feedback has been recorded. We really appreciate you taking the time to share your thoughts.
        </p>
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.45 }}
        className="flex gap-3"
      >
        <Link href="/">
          <Button variant="ghost">Back to Home</Button>
        </Link>
      </motion.div>
    </div>
  )
}
