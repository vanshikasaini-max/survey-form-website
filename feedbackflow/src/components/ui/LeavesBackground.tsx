'use client'
import { motion, useSpring, useTransform } from 'framer-motion'
import { useEffect, useState } from 'react'

const LEAF_SVG = (
  <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M21 3C21 3 13.5 3 8 7C2.5 11 1.5 17 1.5 17C1.5 17 4 19.5 7 19.5C10 19.5 14 16.5 18 11C22 5.5 21 3 21 3Z" />
    <path d="M11 11L1.5 22.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
)

const LEAF_COUNT = 60

export default function LeavesBackground() {
  const [mounted, setMounted] = useState(false)
  const [leafData, setLeafData] = useState<any[]>([])
  const x = useSpring(0, { stiffness: 50, damping: 20 })
  const y = useSpring(0, { stiffness: 50, damping: 20 })

  useEffect(() => {
    const checkMobile = () => {
      const isMobile = window.innerWidth < 768
      const count = isMobile ? 25 : LEAF_COUNT

      const generated = Array.from({ length: count }).map((_, i) => ({
        i,
        depth: 0.5 + Math.random() * 1.5,
        initialX: Math.random() * 100,
        initialY: Math.random() * 100,
        size: (isMobile ? 15 : 20) + Math.random() * 40,
        rotation: Math.random() * 360,
        opacity: 0.1 + Math.random() * 0.15
      }))
      setLeafData(generated)

      // Mouse move effect for desktop
      const handleMouseMove = (e: MouseEvent) => {
        x.set((e.clientX / window.innerWidth) - 0.5)
        y.set((e.clientY / window.innerHeight) - 0.5)
      }

      if (!isMobile) {
        window.addEventListener('mousemove', handleMouseMove)
      }
      return handleMouseMove
    }

    const mouseCleanup = checkMobile()
    setMounted(true)

    const handleResize = () => {
      checkMobile()
    }
    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('mousemove', mouseCleanup)
    }
  }, [x, y])

  if (!mounted) return null

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10" aria-hidden="true">
      {leafData.map((leaf) => (
        <Leaf key={leaf.i} {...leaf} mouseX={x} mouseY={y} />
      ))}
    </div>
  )
}

function Leaf({ depth, initialX, initialY, size, rotation, opacity, mouseX, mouseY }: any) {
  const moveX = useTransform(mouseX, (v: number) => v * 120 * depth)
  const moveY = useTransform(mouseY, (v: number) => v * 120 * depth)

  return (
    <motion.div
      style={{
        position: 'absolute',
        top: `${initialY}%`,
        left: `${initialX}%`,
        width: size,
        height: size,
        rotate: rotation,
        opacity: opacity,
        color: '#41431B',
        x: moveX,
        y: moveY,
      }}
      initial={{ scale: 0, rotate: rotation - 20 }}
      animate={{ 
        scale: 1, 
        rotate: rotation,
        y: [0, -10, 0] // Subtle drift
      }}
      transition={{ 
        scale: { duration: 1, delay: Math.random() * 0.8 },
        y: { duration: 4 + Math.random() * 4, repeat: Infinity, ease: "easeInOut" }
      }}
    >
      {LEAF_SVG}
    </motion.div>
  )
}
