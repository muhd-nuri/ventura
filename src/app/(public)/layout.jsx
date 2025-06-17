import { BottomNavigator } from '@/components/layout/public/bottom-navigator'
import { SiteFooter } from '@/components/layout/public/site-footer'
import { SiteHeader } from '@/components/layout/public/site-header'
import { auth } from '@/lib/auth'
import { headers } from 'next/headers'

export const metadata = {
  title: 'Starter App',
  robots: {
    index: false,
    follow: false,
  },
}

export default async function PublicLayout({ children }) {
  const session = await auth.api.getSession({
    headers: await headers(),
  })
  const user = session?.user
  return (
    <div className='flex flex-1 flex-col min-h-screen'>
      <SiteHeader user={user} />
      <main className='flex flex-1 flex-col  mt-20'>{children}</main>
      <SiteFooter />
      <BottomNavigator />
    </div>
  )
}
