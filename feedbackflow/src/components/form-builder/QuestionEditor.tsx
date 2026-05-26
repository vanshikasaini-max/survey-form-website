'use client'
import { motion, AnimatePresence } from 'framer-motion'
import { Trash2, GripVertical, ChevronDown, ChevronUp } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useState } from 'react'
import Badge from '@/components/ui/Badge'

export interface QuestionDraft {
  id: string
  type: 'text' | 'textarea' | 'rating' | 'multiplechoice'
  label: string
  required: boolean
  options?: string[]
  order: number
}

interface QuestionEditorProps {
  question: QuestionDraft
  index: number
  onChange: (id: string, updates: Partial<QuestionDraft> | ((q: QuestionDraft) => QuestionDraft)) => void
  onDelete: (id: string) => void
  onMoveUp: (id: string) => void
  onMoveDown: (id: string) => void
  isFirst: boolean
  isLast: boolean
}

const typeLabels: Record<QuestionDraft['type'], string> = {
  text: 'Short Text',
  textarea: 'Long Text',
  rating: 'Star Rating',
  multiplechoice: 'Multiple Choice',
}

export default function QuestionEditor({
  question,
  index,
  onChange,
  onDelete,
  onMoveUp,
  onMoveDown,
  isFirst,
  isLast,
}: QuestionEditorProps) {
  const [optionInput, setOptionInput] = useState('')

  const addOption = () => {
    if (!optionInput.trim()) return
    onChange(question.id, (q) => ({
      ...q,
      options: [...(q.options ?? []), optionInput.trim()],
    }))
    setOptionInput('')
  }

  const removeOption = (i: number) => {
    onChange(question.id, (q) => {
      const opts = [...(q.options ?? [])]
      opts.splice(i, 1)
      return { ...q, options: opts }
    })
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="bg-bg border border-border rounded-2xl p-4 group"
    >
      <div className="flex items-start gap-3">
        {/* Drag handle & reorder */}
        <div className="flex flex-col items-center gap-0.5 mt-1 opacity-40 group-hover:opacity-100 transition-opacity">
          <button
            type="button"
            onClick={() => onMoveUp(question.id)}
            disabled={isFirst}
            className="p-0.5 hover:text-primary disabled:opacity-30"
          >
            <ChevronUp size={14} />
          </button>
          <GripVertical size={14} className="text-muted cursor-grab active:cursor-grabbing" />
          <button
            type="button"
            onClick={() => onMoveDown(question.id)}
            disabled={isLast}
            className="p-0.5 hover:text-primary disabled:opacity-30"
          >
            <ChevronDown size={14} />
          </button>
        </div>

        <div className="flex-1 space-y-3">
          {/* Header row */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-muted w-5 text-center">{index + 1}</span>
            <select
              value={question.type}
              onChange={(e) => onChange(question.id, { type: e.target.value as QuestionDraft['type'] })}
              className="text-[10px] sm:text-xs font-medium bg-secondary/20 text-primary border border-border rounded-lg px-1.5 sm:px-2 py-0.5 sm:py-1 focus:outline-none"
            >
              {Object.entries(typeLabels).map(([val, label]) => (
                <option key={val} value={val}>{label}</option>
              ))}
            </select>
            <label className="flex items-center gap-1.5 text-[10px] sm:text-xs text-muted ml-auto cursor-pointer whitespace-nowrap">
              <input
                type="checkbox"
                checked={question.required}
                onChange={(e) => onChange(question.id, { required: e.target.checked })}
                className="accent-primary w-3.5 h-3.5"
              />
              Required
            </label>
            <button
              type="button"
              onClick={() => onDelete(question.id)}
              className="text-muted hover:text-red-500 transition-colors"
            >
              <Trash2 size={15} />
            </button>
          </div>

          {/* Question label */}
          <input
            type="text"
            value={question.label}
            onChange={(e) => onChange(question.id, { label: e.target.value })}
            placeholder="Question text…"
            className="w-full bg-transparent border-b border-border focus:border-primary outline-none text-sm text-primary py-1 placeholder:text-muted transition-colors"
          />

          {/* Multiple choice options */}
          {question.type === 'multiplechoice' && (
            <div className="space-y-3 pl-2 pt-2 border-t border-border/50">
              <p className="text-[10px] font-bold text-muted uppercase tracking-wider">Options</p>
              <div className="space-y-2">
              <AnimatePresence>
                {(question.options ?? []).map((opt, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -5 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -5 }}
                    className="flex items-center gap-2 text-sm"
                  >
                    <span className="w-4 h-4 border border-border rounded-full flex-shrink-0" />
                    <span className="flex-1 text-primary">{opt}</span>
                    <button
                      type="button"
                      onClick={() => removeOption(i)}
                      className="text-muted hover:text-red-500"
                    >
                      <Trash2 size={12} />
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={optionInput}
                  onChange={(e) => setOptionInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addOption())}
                  placeholder="Add option…"
                  className="flex-1 text-xs bg-transparent border-b border-border focus:border-primary outline-none py-1 text-primary placeholder:text-muted"
                />
                <button
                  type="button"
                  onClick={addOption}
                  className="text-xs text-secondary font-semibold hover:text-primary transition-colors"
                >
                  Add
                </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  )
}
