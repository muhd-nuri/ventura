import Link from 'next/link'
import { Icon } from '@iconify/react'

export function SocialFooter() {
  return (
    <div className='flex gap-2 '>
      <Link href='#'>
        <Icon icon='carbon:logo-facebook' className='h-8 w-8' />
      </Link>
      <Link href='#'>
        <Icon icon='carbon:logo-twitter' className='h-8 w-8' />
      </Link>
      <Link href='#'>
        <Icon icon='carbon:logo-instagram' className='h-8 w-8' />
      </Link>
      <Link href='#'>
        <Icon icon='carbon:logo-linkedin' className='h-8 w-8' />
      </Link>
      <Link href='#'>
        <Icon icon='carbon:logo-youtube' className='h-8 w-8' />
      </Link>
    </div>
  )
}
