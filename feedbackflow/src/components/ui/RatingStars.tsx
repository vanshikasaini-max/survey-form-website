'use client'
import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import { cn } from '@/lib/utils'

interface RatingStarsProps {
  value?: number
  onChange?: (val: number) => void
  readOnly?: boolean
  size?: 'sm' | 'md' | 'lg'
}

export default function RatingStars({
  value = 0,
  onChange,
  readOnly = false,
  size = 'md',
}: RatingStarsProps) {
  const sizes = { sm: 16, md: 24, lg: 32 }
  const px = sizes[size]

  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <motion.button
          key={star}
          type="button"
          disabled={readOnly}
          whileHover={readOnly ? {} : { scale: 1.2 }}
          whileTap={readOnly ? {} : { scale: 0.9 }}
          onClick={() => onChange?.(star)}
          className={cn('focus:outline-none', readOnly ? 'cursor-default' : 'cursor-pointer')}
        >
          <Star
            size={px}
            className={cn(
              'transition-colors duration-150',
              star <= value ? 'fill-amber-400 text-amber-400' : 'fill-none text-muted'
            )}
          />
        </motion.button>
      ))}
    </div>
  )
}
