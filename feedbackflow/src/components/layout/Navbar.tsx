'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion } from 'framer-motion'
import { BarChart2, Plus, Zap } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function Navbar() {
  const pathname = usePathname()

  const links = [
    { href: '/dashboard', label: 'Dashboard', icon: BarChart2 },
  ]

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="sticky top-0 z-50 border-b border-border bg-bg/80 backdrop-blur-md"
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-1.5 sm:gap-2 group flex-shrink-0">
          <motion.div
            whileHover={{ rotate: 15 }}
            className="w-7 h-7 sm:w-8 sm:h-8 bg-primary rounded-lg flex items-center justify-center"
          >
            <Zap size={14} className="text-bg sm:size-[16px]" />
          </motion.div>
          <span className="font-bold text-lg sm:text-xl text-primary tracking-tight">
            Feedback<span className="text-secondary">Flow</span>
          </span>
        </Link>

        {/* Nav links */}
        <div className="flex items-center gap-1">
          {links.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200',
                pathname?.startsWith(href)
                  ? 'bg-secondary text-primary shadow-sm'
                  : 'text-primary/70 hover:text-primary hover:bg-card'
              )}
            >
              <Icon size={16} />
              <span className="hidden sm:inline">{label}</span>
            </Link>
          ))}
          <Link
            href="/dashboard/create"
            className="ml-1 sm:ml-2 flex items-center gap-1.5 px-3 sm:px-4 py-1.5 bg-primary text-background rounded-lg text-sm font-semibold hover:bg-primary/90 transition-all duration-200 shadow-sm hover:shadow-md"
          >
            <Plus size={15} />
            <span className="hidden sm:inline">New Form</span>
            <span className="sm:hidden">New</span>
          </Link>
        </div>
      </div>
    </motion.nav>
  )
}
