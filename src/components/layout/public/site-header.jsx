'use client'

import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { usePathname, useRouter } from 'next/navigation'
import { MainNav } from './main-nav'

export function SiteHeader({ user }) {
  const { resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const router = useRouter()

  // Handle scroll events for header transparency
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60)
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll() // Check initial scroll position
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Ensure the component is mounted before rendering theme-dependent content
  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    // Prevent server-client mismatch by not rendering until mounted
    return null
  }

  return (
    <motion.header
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      className={`fixed w-full z-50 transition-all duration-500 py-2 bg-background/95 backdrop-blur-md border-b shadow-sm `}
    >
      <div className='container mx-auto px-4 '>
        <div className='flex items-center justify-between h-14'>
          {/* Logo */}
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className='relative z-10 cursor-pointer'
            onClick={() => {
              router.push('/')
            }}
          >
            <span className='transition-all duration-300 whitespace-nowrap text-lg font-semibold'>
              Starter App
            </span>
          </motion.div>

          <MainNav theme={resolvedTheme} user={user} />
        </div>
      </div>
    </motion.header>
  )
}
