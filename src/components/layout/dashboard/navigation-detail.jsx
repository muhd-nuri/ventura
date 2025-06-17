'use client'

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import { usePathname } from 'next/navigation'
import { Fragment } from 'react'

export function NavigationDetail() {
  const pathname = usePathname()
  const pathParts = pathname.split('/').filter((part) => part)
  return (
    <Breadcrumb>
      <BreadcrumbList>
        {pathParts.map((part, index) => {
          const href = `/${pathParts.slice(0, index + 1).join('/')}`
          const isLast = index === pathParts.length - 1

          return (
            <Fragment key={part}>
              <BreadcrumbItem className='capitalize'>
                {isLast ? (
                  <span>{part}</span>
                ) : (
                  <BreadcrumbLink href={href}>{part}</BreadcrumbLink>
                )}
              </BreadcrumbItem>
              {!isLast && <BreadcrumbSeparator className='hidden md:block' />}
            </Fragment>
          )
        })}
      </BreadcrumbList>
    </Breadcrumb>
  )
}
