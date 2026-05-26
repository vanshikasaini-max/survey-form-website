'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Eye, EyeOff, Loader2 } from 'lucide-react'
import { v4 as uuidv4 } from 'uuid'
import Button from '@/components/ui/Button'
import QuestionEditor, { QuestionDraft } from '@/components/form-builder/QuestionEditor'
import FormPreview from '@/components/form-builder/FormPreview'

export default function CreateFormPage() {
  const router = useRouter()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [questions, setQuestions] = useState<QuestionDraft[]>([])
  const [saving, setSaving] = useState(false)
  const [showPreview, setShowPreview] = useState(false)
  const [error, setError] = useState('')

  const addQuestion = () => {
    setQuestions((prev) => [
      ...prev,
      {
        id: uuidv4(),
        type: 'text',
        label: '',
        required: false,
        options: [],
        order: prev.length,
      },
    ])
  }

  const updateQuestion = (id: string, updates: Partial<QuestionDraft> | ((q: QuestionDraft) => QuestionDraft)) => {
    setQuestions((prev) =>
      prev.map((q) => {
        if (q.id === id) {
          if (typeof updates === 'function') {
            return updates(q)
          }
          return { ...q, ...updates }
        }
        return q
      })
    )
  }

  const deleteQuestion = (id: string) => {
    setQuestions((prev) => prev.filter((q) => q.id !== id).map((q, i) => ({ ...q, order: i })))
  }

  const moveUp = (id: string) => {
    setQuestions((prev) => {
      const idx = prev.findIndex((q) => q.id === id)
      if (idx <= 0) return prev
      const arr = [...prev]
      ;[arr[idx - 1], arr[idx]] = [arr[idx], arr[idx - 1]]
      return arr.map((q, i) => ({ ...q, order: i }))
    })
  }

  const moveDown = (id: string) => {
    setQuestions((prev) => {
      const idx = prev.findIndex((q) => q.id === id)
      if (idx >= prev.length - 1) return prev
      const arr = [...prev]
      ;[arr[idx], arr[idx + 1]] = [arr[idx + 1], arr[idx]]
      return arr.map((q, i) => ({ ...q, order: i }))
    })
  }

  const publish = async () => {
    setError('')
    if (!title.trim()) { setError('Form title is required'); return }
    if (questions.length === 0) { setError('Add at least one question'); return }

    setSaving(true)
    try {
      const res = await fetch('/api/forms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, description, questions }),
      })
      if (!res.ok) throw new Error()
      const form = await res.json()
      router.push(`/dashboard?created=${form.id}`)
    } catch {
      setError('Something went wrong. Please try again.')
      setSaving(false)
    }
  }

  return (
    <div className="w-full max-w-6xl mx-auto space-y-6 pb-12">
      {/* Page header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-primary">Create Form</h1>
          <p className="text-sm text-primary/60 mt-0.5 sm:mt-1">Build your survey with drag-and-drop questions</p>
        </div>
        <div className="flex w-full sm:w-auto gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowPreview(!showPreview)}
            className="flex-1 sm:flex-none gap-1.5"
          >
            {showPreview ? <EyeOff size={15} /> : <Eye size={15} />}
            <span className="xs:inline">{showPreview ? 'Hide Preview' : 'Preview'}</span>
          </Button>
          <Button onClick={publish} loading={saving} size="md" className="flex-1 sm:flex-none px-6">
            Publish
          </Button>
        </div>
      </motion.div>

      {error && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl px-4 py-3"
        >
          {error}
        </motion.div>
      )}

      <div className={`grid gap-6 ${showPreview ? 'lg:grid-cols-2' : 'grid-cols-1'}`}>
        {/* Builder */}
        <div className="space-y-4">
          {/* Form meta */}
          <div className="bg-card border border-border rounded-2xl p-5 space-y-4">
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Form title…"
              className="w-full text-xl font-bold bg-transparent border-b border-border focus:border-primary outline-none text-primary py-1 placeholder:text-muted"
            />
            <input
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Description (optional)"
              className="w-full text-sm bg-transparent border-b border-border focus:border-primary outline-none text-primary/70 py-1 placeholder:text-muted"
            />
          </div>

          {/* Questions */}
          <AnimatePresence>
            {questions.map((q, i) => (
              <QuestionEditor
                key={q.id}
                question={q}
                index={i}
                onChange={updateQuestion}
                onDelete={deleteQuestion}
                onMoveUp={moveUp}
                onMoveDown={moveDown}
                isFirst={i === 0}
                isLast={i === questions.length - 1}
              />
            ))}
          </AnimatePresence>

          {/* Add question button */}
          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            onClick={addQuestion}
            className="w-full border-2 border-dashed border-border rounded-2xl py-4 flex items-center justify-center gap-2 text-sm font-medium text-muted hover:border-secondary hover:text-secondary transition-colors"
          >
            <Plus size={16} />
            Add Question
          </motion.button>
        </div>

        {/* Preview panel */}
        {showPreview && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="bg-card border border-border rounded-2xl p-6 h-fit sticky top-24"
          >
            <p className="text-xs font-semibold text-muted uppercase tracking-wider mb-4">Live Preview</p>
            <FormPreview title={title} description={description} questions={questions} />
          </motion.div>
        )}
      </div>
    </div>
  )
}
