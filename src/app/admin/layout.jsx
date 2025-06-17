import { AppSidebar } from '@/components/layout/dashboard/app-sidebar'
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar'
import { SiteHeader } from '@/components/layout/dashboard/site-header'
import { auth } from '@/lib/auth'
import { headers } from 'next/headers'

export const metadata = {
  title: 'Admin Dashboard',
  robots: {
    index: false,
    follow: false,
  },
}

export default async function DashboardLayout({ children }) {
  const session = await auth.api.getSession({
    headers: await headers(),
  })
  const user = session?.user
  return (
    <SidebarProvider
      style={{
        '--sidebar-width': 'calc(var(--spacing) * 72)',
        '--header-height': 'calc(var(--spacing) * 12)',
      }}
    >
      <AppSidebar variant='inset' user={user} />
      <SidebarInset>
        <SiteHeader />
        <div className='flex flex-1 flex-col '>
          <div className='@container/main flex flex-1 flex-col gap-2'>
            <div vaul-drawer-wrapper='' className='bg-background'>
              {children}
            </div>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
