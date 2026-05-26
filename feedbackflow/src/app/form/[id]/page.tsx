'use client'
import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, ChevronRight } from 'lucide-react'
import Button from '@/components/ui/Button'
import RatingStars from '@/components/ui/RatingStars'

interface Question {
  id: string
  type: string
  label: string
  required: boolean
  options: string[]
  order: number
}

interface Form {
  id: string
  title: string
  description?: string
  questions: Question[]
}

export default function PublicFormPage() {
  const { id } = useParams<{ id: string }>()
  const router = useRouter()
  const [form, setForm] = useState<Form | null>(null)
  const [loading, setLoading] = useState(true)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [submitting, setSubmitting] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    fetch(`/api/forms/${id}`)
      .then((r) => {
        if (!r.ok) { setNotFound(true); setLoading(false); return null }
        return r.json()
      })
      .then((data) => { if (data) { setForm(data); setLoading(false) } })
      .catch(() => { setNotFound(true); setLoading(false) })
  }, [id])

  const setAnswer = (qId: string, val: string) => {
    setAnswers((prev) => ({ ...prev, [qId]: val }))
    setErrors((prev) => { const e = { ...prev }; delete e[qId]; return e })
  }

  const validate = () => {
    const errs: Record<string, string> = {}
    for (const q of form!.questions) {
      if (q.required && !answers[q.id]?.trim()) {
        errs[q.id] = 'This field is required'
      }
    }
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const submit = async () => {
    if (!validate()) return
    setSubmitting(true)
    const payload = {
      formId: id,
      answers: Object.entries(answers).map(([questionId, value]) => ({ questionId, value })),
    }
    const res = await fetch('/api/responses', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    if (res.ok) {
      router.push(`/form/${id}/success`)
    } else {
      setSubmitting(false)
      alert('Submission failed. Please try again.')
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center py-32 text-muted text-sm">
        Loading form…
      </div>
    )
  }

  if (notFound || !form) {
    return (
      <div className="flex flex-col items-center justify-center py-32 gap-4 text-center">
        <h2 className="text-2xl font-bold text-primary">Form not found</h2>
        <p className="text-primary/60">This form may have been deleted or the link is invalid.</p>
      </div>
    )
  }

  return (
    <div className="w-full max-w-5xl mx-auto pb-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-card border border-border rounded-2xl sm:rounded-3xl p-5 sm:p-8 shadow-sm space-y-6 sm:space-y-8"
      >
        {/* Header */}
        <div className="space-y-1 sm:space-y-2">
          <h1 className="text-2xl sm:text-3xl font-bold text-primary leading-tight">{form.title}</h1>
          {form.description && (
            <p className="text-primary/60 text-sm sm:text-base">{form.description}</p>
          )}
        </div>

        {/* Questions */}
        <div className="space-y-6">
          {form.questions.map((q, i) => (
            <motion.div
              key={q.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="space-y-2"
            >
              <label className="block text-sm font-semibold text-primary">
                {q.label}
                {q.required && <span className="text-red-500 ml-1">*</span>}
              </label>

              {q.type === 'text' && (
                <input
                  type="text"
                  value={answers[q.id] ?? ''}
                  onChange={(e) => setAnswer(q.id, e.target.value)}
                  placeholder="Your answer…"
                  className="w-full border border-border rounded-xl px-4 py-2.5 text-sm bg-bg text-primary focus:outline-none focus:border-primary transition-colors"
                />
              )}

              {q.type === 'textarea' && (
                <textarea
                  value={answers[q.id] ?? ''}
                  onChange={(e) => setAnswer(q.id, e.target.value)}
                  placeholder="Your answer…"
                  rows={4}
                  className="w-full border border-border rounded-xl px-4 py-2.5 text-sm bg-bg text-primary focus:outline-none focus:border-primary transition-colors resize-none"
                />
              )}

              {q.type === 'rating' && (
                <RatingStars
                  value={parseInt(answers[q.id] ?? '0')}
                  onChange={(val) => setAnswer(q.id, String(val))}
                  size="lg"
                />
              )}

              {q.type === 'multiplechoice' && (
                <div className="space-y-2">
                  {q.options.map((opt) => (
                    <label
                      key={opt}
                      className="flex items-center gap-3 cursor-pointer group"
                    >
                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
                          answers[q.id] === opt
                            ? 'border-primary bg-primary ring-2 ring-primary/20'
                            : 'border-border bg-bg group-hover:border-secondary'
                        }`}
                      >
                        {answers[q.id] === opt && (
                          <motion.div 
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="w-2 h-2 rounded-full bg-background" 
                          />
                        )}
                      </div>
                      <input
                        type="radio"
                        name={q.id}
                        value={opt}
                        checked={answers[q.id] === opt}
                        onChange={() => setAnswer(q.id, opt)}
                        className="sr-only"
                      />
                      <span className={`text-sm transition-colors ${
                        answers[q.id] === opt ? 'text-primary font-medium' : 'text-primary/70 group-hover:text-primary'
                      }`}>
                        {opt}
                      </span>
                    </label>
                  ))}
                </div>
              )}

              {errors[q.id] && (
                <p className="text-xs text-red-500">{errors[q.id]}</p>
              )}
            </motion.div>
          ))}
        </div>

        {/* Submit */}
        <div className="pt-2 sm:pt-4">
          <Button onClick={submit} loading={submitting} size="lg" className="w-full sm:w-auto gap-2 py-6 sm:py-3">
            Submit Response
            <Send size={15} />
          </Button>
        </div>
      </motion.div>
    </div>
  )
}
