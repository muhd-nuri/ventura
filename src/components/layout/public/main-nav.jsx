'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Menu } from 'lucide-react'
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { createPortal } from 'react-dom'
import { RightNav } from './right-nav'

export function MainNav({ theme, user }) {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  // Set mounted state after component mounts
  useEffect(() => {
    setMounted(true)
    return () => setMounted(false)
  }, [])

  // Navigation links
  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Blog', href: '/blog' },
    { name: 'About', href: '/about-us' },
    { name: 'Contact', href: '/contact-us' },
  ]

  // Mobile menu component to be rendered in portal
  const MobileMenu = () => {
    if (!mounted) return null

    return createPortal(
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          backdropFilter: 'blur(8px)',
          zIndex: 9999999,
          display: 'flex',
          justifyContent: 'flex-end',
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) setMobileMenuOpen(false)
        }}
      >
        <div
          style={{
            backgroundColor: theme === 'dark' ? '#09090B' : '#ffffff',
            height: '100%',
            width: '85%',
            maxWidth: '350px',
            display: 'flex',
            flexDirection: 'column',
            padding: '32px 24px',
            boxShadow:
              theme === 'dark'
                ? '0 0 40px rgba(0, 0, 0, 0.8)'
                : '0 0 40px rgba(0, 0, 0, 0.1)',
            animation: 'slideIn 0.3s ease-out forwards',
          }}
        >
          <style jsx global>{`
            @keyframes slideIn {
              from {
                transform: translateX(100%);
              }
              to {
                transform: translateX(0);
              }
            }
          `}</style>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '40px',
            }}
          >
            {/* <img
              src='/assets/logo.png'
              alt='App Logo'
              style={{ height: '30px', objectFit: 'contain' }}
            /> */}

            <span className='transition-all duration-300 whitespace-nowrap text-lg font-semibold'>
              Starter App
            </span>
            <Button
              variant='ghost'
              size='icon'
              onClick={() => setMobileMenuOpen(false)}
              style={{
                borderRadius: '50%',
                padding: '8px',
              }}
            >
              <svg
                width='20'
                height='20'
                viewBox='0 0 24 24'
                fill='none'
                xmlns='http://www.w3.org/2000/svg'
              >
                <path
                  d='M18 6L6 18M6 6L18 18'
                  stroke='currentColor'
                  strokeWidth='2'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
              </svg>
            </Button>
          </div>

          <nav
            style={{
              display: 'flex',
              flexDirection: 'column',
              flex: 1,
              marginTop: '12px',
            }}
          >
            {navLinks.map((link, index) => {
              const isActive =
                pathname === link.href ||
                (link.href !== '/' && pathname.startsWith(link.href))

              return (
                <Link
                  key={index}
                  href={link.href}
                  style={{
                    padding: '16px 0',
                    borderBottom: `1px solid ${theme === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'}`,
                    fontWeight: isActive ? 600 : 400,
                    color: isActive
                      ? theme === 'dark'
                        ? '#ffffff'
                        : '#000000'
                      : theme === 'dark'
                        ? '#ffffff'
                        : '#000000',
                    fontSize: '1.125rem',
                    transition: 'all 0.2s ease',
                  }}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              )
            })}

            {/* <SignedIn>
              <Link
                href='/user/donation'
                style={{
                  padding: '16px 0',
                  borderBottom: `1px solid ${theme === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'}`,
                  fontWeight: pathname.startsWith('/user') ? 600 : 400,
                  color: pathname.startsWith('/user')
                    ? theme === 'dark'
                      ? '#ffffff'
                      : '#000000'
                    : theme === 'dark'
                      ? '#aaaaaa'
                      : '#666666',
                  fontSize: '1.125rem',
                  transition: 'all 0.2s ease',
                }}
                onClick={() => setMobileMenuOpen(false)}
              >
                Dashboard
              </Link>
            </SignedIn> */}
          </nav>

          <div style={{ marginTop: 'auto', paddingTop: '40px' }}>
            <Button
              size='lg'
              className='bg-primary text-primary-foreground hover:bg-primary/90 w-full'
              style={{
                padding: '16px',
                borderRadius: '8px',
                fontSize: '1rem',
                fontWeight: 700,
              }}
            >
              Join Now
            </Button>
          </div>
        </div>
      </div>,
      document.body
    )
  }

  return (
    <div className='w-full flex items-center justify-end space-x-2'>
      {/* Desktop Navigation */}
      <nav className='hidden md:flex items-center space-x-2'>
        {navLinks.map((link, index) => {
          const isActive =
            pathname === link.href ||
            (link.href !== '/' && pathname.startsWith(link.href))

          return (
            <Link
              key={index}
              href={link.href}
              className={`relative px-3 py-2 text-sm font-medium transition-colors text-foreground/80 hover:text-foreground ${isActive ? 'font-semibold' : ''}`}
            >
              {link.name}
              {isActive && (
                <motion.div
                  layoutId='navbar-indicator'
                  className={`absolute bottom-0 left-0 right-0 h-0.5 bg-primary`}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              )}
            </Link>
          )
        })}

        {/* <SignedIn>
          <Link
            href='/user/donation'
            className={`relative px-3 py-2 text-sm font-medium transition-colors ${
              transparent
                ? 'text-white hover:text-white/90'
                : 'text-foreground/80 hover:text-foreground'
            } ${pathname.startsWith('/user') ? 'font-semibold' : ''}`}
          >
            Dashboard
            {pathname.startsWith('/user') && (
              <motion.div
                layoutId='navbar-indicator-dashboard'
                className={`absolute bottom-0 left-0 right-0 h-0.5 ${
                  transparent ? 'bg-white' : 'bg-primary'
                }`}
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              />
            )}
          </Link>
        </SignedIn> */}
      </nav>

      {/* User account section */}
      <RightNav user={user} />

      {/* Mobile menu button */}
      <Button
        variant='ghost'
        size='icon'
        className={`md:hidden `}
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      >
        <Menu className='h-5 w-5' />
      </Button>

      {/* Render mobile menu with portal */}
      {mobileMenuOpen && <MobileMenu />}
    </div>
  )
}
