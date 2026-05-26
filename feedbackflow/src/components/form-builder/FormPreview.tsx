'use client'
import { QuestionDraft } from './QuestionEditor'
import RatingStars from '@/components/ui/RatingStars'

interface FormPreviewProps {
  title: string
  description: string
  questions: QuestionDraft[]
}

export default function FormPreview({ title, description, questions }: FormPreviewProps) {
  return (
    <div className="space-y-4">
      <div className="mb-2">
        <h2 className="text-lg font-bold text-primary">{title || 'Untitled Form'}</h2>
        {description && <p className="text-sm text-muted mt-1">{description}</p>}
      </div>
      {questions.length === 0 && (
        <p className="text-sm text-muted italic">Add questions to see preview</p>
      )}
      {questions.map((q, i) => (
        <div key={q.id} className="space-y-2">
          <label className="text-sm font-medium text-primary flex items-center gap-1">
            {q.label || <span className="text-muted italic">Question {i + 1}</span>}
            {q.required && <span className="text-red-500 text-xs">*</span>}
          </label>

          {q.type === 'text' && (
            <input
              disabled
              placeholder="Short answer"
              className="w-full border border-border rounded-lg px-3 py-2 text-sm bg-bg opacity-70"
            />
          )}

          {q.type === 'textarea' && (
            <textarea
              disabled
              rows={3}
              placeholder="Long answer"
              className="w-full border border-border rounded-lg px-3 py-2 text-sm bg-bg resize-none opacity-70"
            />
          )}

          {q.type === 'rating' && (
            <RatingStars value={0} readOnly={false} size="md" />
          )}

          {q.type === 'multiplechoice' && (
            <div className="space-y-1.5">
              {(q.options ?? []).length === 0 && (
                <p className="text-xs text-muted italic">No options added yet</p>
              )}
              {(q.options ?? []).map((opt, j) => (
                <label key={j} className="flex items-center gap-2 text-sm text-primary cursor-pointer">
                  <input type="radio" name={`preview-${q.id}`} disabled className="accent-primary" />
                  {opt}
                </label>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
