'use client'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { LayoutDashboard, LogIn } from 'lucide-react'

export function RightNav({ user }) {
  const redirectUrl = encodeURIComponent(window.location.href)
  const signInUrl = `/sign-in?callbackUrl=${redirectUrl}`

  return (
    <div className='flex items-center'>
      {user ? (
        <Button asChild size='sm'>
          <Link href='/admin' className='flex items-center'>
            <LayoutDashboard className='mr-2 h-4 w-4' />
            <span className='font-bold'>Dashboard</span>
          </Link>
        </Button>
      ) : (
        <Button asChild size='sm'>
          <Link href={signInUrl} className='flex items-center'>
            <LogIn className='mr-2 h-4 w-4' />
            <span className='font-bold'>SIGN IN</span>
          </Link>
        </Button>
      )}
    </div>
  )
}
