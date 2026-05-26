import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/layout/Navbar'

export const metadata: Metadata = {
  title: 'FeedbackFlow – Collect & Analyze Feedback',
  description: 'Create beautiful feedback forms, collect responses, and visualize insights with FeedbackFlow.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-background text-foreground flex flex-col overflow-x-hidden">
        <Navbar />
        <main className="flex-1 w-full py-8">
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6">
            {children}
          </div>
        </main>
      </body>
    </html>
  )
}
