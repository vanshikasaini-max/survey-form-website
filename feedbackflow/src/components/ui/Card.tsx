'use client'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { HTMLAttributes } from 'react'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  hover?: boolean
}

export function Card({ className, hover = false, children, ...props }: CardProps) {
  if (hover) {
    return (
      <motion.div
        whileHover={{ y: -2, boxShadow: '0 8px 30px rgba(65,67,27,0.12)' }}
        transition={{ duration: 0.2 }}
        className={cn('bg-card rounded-2xl border border-border p-5', className)}
        {...(props as any)}
      >
        {children}
      </motion.div>
    )
  }
  return (
    <div className={cn('bg-card rounded-2xl border border-border p-5', className)} {...props}>
      {children}
    </div>
  )
}

export function CardHeader({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('mb-4', className)} {...props}>
      {children}
    </div>
  )
}

export function CardTitle({ className, children, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3 className={cn('text-lg font-semibold text-primary leading-tight', className)} {...props}>
      {children}
    </h3>
  )
}

export function CardContent({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('text-sm text-foreground/70', className)} {...props}>
      {children}
    </div>
  )
}
