'use client'
import { Separator } from '@/components/ui/separator'
import Link from 'next/link'
import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'
import { Mail, Phone, MapPin, ExternalLink, ChevronRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { SocialFooter } from './social-footer'

export function SiteFooter() {
  const { resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        duration: 0.5,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 },
    },
  }

  // Ensure the component is mounted before rendering theme-dependent content
  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    // Prevent server-client mismatch by not rendering until mounted
    return null
  }

  const footerLinks = [
    { title: 'About Us', href: '/about-us' },
    { title: 'Contact Us', href: '/contact-us' },
    { title: 'Blog', href: '/blog' },
  ]

  return (
    <footer
      className='bg-muted/30 border-t border-border/30 py-16 w-full'
      ref={ref}
    >
      <motion.div
        className='container mx-auto px-4'
        variants={containerVariants}
        initial='hidden'
        animate={inView ? 'visible' : 'hidden'}
      >
        <div className='grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4'>
          {/* Logo and social icons */}
          <motion.div variants={itemVariants} className='space-y-6'>
            <span>Starter App</span>
            <p className='text-muted-foreground max-w-xs'>
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Excepturi, nemo ipsa.
            </p>
            <SocialFooter />
          </motion.div>

          {/* Contact info */}
          <motion.div variants={itemVariants} className='space-y-6'>
            <h3 className='text-lg font-semibold'>Contact Us</h3>
            <div className='space-y-4'>
              <div className='flex items-start gap-3'>
                <MapPin className='h-5 w-5 text-primary mt-1' />
                <p className='text-sm text-muted-foreground'>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Illum
                  commodi rem iure tenetur? Dolorum praesentium officia porro
                  dicta placeat! Optio culpa natus rerum eveniet pariatur
                  obcaecati dolorum! Nesciunt, accusamus doloremque.
                </p>
              </div>

              <Link
                className='flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors'
                href='mailto:info@gmail.com'
              >
                <Mail className='h-5 w-5 text-primary' />
                <span className='text-sm'>info@gmail.com</span>
              </Link>

              <Link
                target='_blank'
                className='flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors'
                href='https://wa.me/6282129101029'
              >
                <Phone className='h-5 w-5 text-primary' />
                <span className='text-sm'>(+601) 6234 1090</span>
              </Link>
            </div>
          </motion.div>

          {/* Quick links */}
          <motion.div variants={itemVariants} className='space-y-6'>
            <h3 className='text-lg font-semibold'>Quick Links</h3>
            <ul className='space-y-3'>
              {footerLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className='group flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors'
                  >
                    <ChevronRight className='h-4 w-4 mr-2 text-primary opacity-0 group-hover:opacity-100 transition-opacity' />
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Registration info */}
          <motion.div variants={itemVariants} className='space-y-6'>
            <h3 className='text-lg font-semibold'>Registration</h3>
            <div className='p-4 rounded-lg bg-card/60 backdrop-blur-sm border border-border/30'>
              <p className='font-medium mb-1'>Starter App</p>
              <p className='text-sm text-muted-foreground mb-3'>
                Reg No: PPM-006-14-07052014
              </p>
            </div>
          </motion.div>
        </div>

        <Separator className='my-8 opacity-30' />

        <div className='flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground'>
          <p>
            Copyright © {new Date().getFullYear()} Starter App· All rights
            reserved.
          </p>
          <div className='flex gap-6'>
            <Link
              href='/privacy-policy'
              className='hover:text-foreground transition-colors'
            >
              Privacy Policy
            </Link>
            <Link
              href='/terms-of-service'
              className='hover:text-foreground transition-colors'
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </motion.div>
    </footer>
  )
}
