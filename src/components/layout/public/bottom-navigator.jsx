'use client'

import { Icon } from '@iconify/react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Fragment } from 'react'
import { toast } from 'sonner'

export function BottomNavigator() {
  const pathname = usePathname()
  const SIDENAV_ITEMS_APP = [
    {
      title: 'home',
      path: '/',
      iconNonActive: 'tabler:home',
      iconActive: 'tabler:home-filled',
      isAlawaysActive: false,
    },

    {
      title: 'attendance',
      path: '/',
      iconNonActive: 'tabler:fingerprint',
      iconActive: 'tabler:fingerprint',
      isAlawaysActive: true,
    },

    {
      title: 'account',
      path: '/user',
      iconNonActive: 'tabler:user',
      iconActive: 'tabler:user-filled',
      isAlawaysActive: false,
    },
  ]

  return (
    <div className='sticky bottom-0 left-0 z-50 w-full h-16 bg-background/95 backdrop-blur-sm border-t border-border/40 shadow-[0_-2px_10px_rgba(0,0,0,0.03)] md:hidden '>
      <div className='grid h-full max-w-lg grid-cols-3 mx-auto '>
        {SIDENAV_ITEMS_APP.map((item, idx) => {
          const isActive =
            item.path === '/campaigns'
              ? pathname.includes(item.path)
              : pathname === item.path

          return (
            <Fragment key={idx}>
              {item.isAlawaysActive ? (
                <div
                  onClick={() => {
                    toast.error('Membership Not Configured')
                  }}
                  className='inline-flex flex-col items-center cursor-pointer justify-center group -translate-y-6'
                >
                  <div className='relative flex items-center justify-center w-14 h-14 bg-primary rounded-full shadow-[0_4px_12px_rgba(249,215,78,0.35)] hover:shadow-[0_5px_16px_rgba(249,215,78,0.5)] transition-all duration-200 hover:scale-105 active:scale-95'>
                    <Icon
                      icon={item.iconActive}
                      className='text-white text-xl'
                    />
                  </div>
                  <span className='capitalize text-xs font-medium mt-1 text-primary'>
                    {item.title}
                  </span>
                </div>
              ) : (
                <Link
                  href={item.path}
                  className={`inline-flex flex-col items-center justify-center group py-2 relative transition-colors duration-200
                    ${
                      isActive
                        ? 'text-primary'
                        : 'text-muted-foreground hover:text-foreground/80'
                    }
                  `}
                >
                  <Icon
                    icon={isActive ? item.iconActive : item.iconNonActive}
                    className={`h-6 w-6 transition-transform duration-200 ${isActive ? 'scale-110' : 'group-hover:scale-105'}`}
                  />
                  <span className='capitalize text-xs mt-0.5 font-medium'>
                    {item.title}
                  </span>
                </Link>
              )}
            </Fragment>
          )
        })}
      </div>
    </div>
  )
}
