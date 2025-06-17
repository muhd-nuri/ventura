'use client'

import * as React from 'react'
import {
  CalendarDays,
  CornerUpRight,
  Frame,
  HandCoins,
  HandHeart,
  LayoutDashboard,
  Newspaper,
  Settings2,
  SquareChartGantt,
  User,
  Receipt,
  Warehouse,
  Upload,
  Megaphone,
  Tag,
  PanelTop,
} from 'lucide-react'

import { NavMain } from '@/components/layout/dashboard/nav-main'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from '@/components/ui/sidebar'
import Link from 'next/link'
import { NavSingle } from './nav-single'
import { NavUser } from './nav-user'

export function AppSidebar({ user, ...props }) {
  const data = {
    report: [
      {
        name: 'Dashboard',
        url: '/admin',
        icon: LayoutDashboard,
      },
    ],
    navMain: [
      {
        title: 'Master',
        url: '/admin/master',
        icon: Megaphone,
        items: [
          {
            title: 'Info',
            url: '/admin/master',
          },
          {
            title: 'User',
            url: '/admin/master/user',
          },
        ],
      },
    ],
  }

  return (
    <Sidebar collapsible='icon' {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              className='data-[slot=sidebar-menu-button]:!p-1.5'
            >
              <Link href='/'>
                <PanelTop className='!size-5' />
                <span className='text-base font-semibold'>Starter App</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavSingle data={data.report} title={'summary'} />
        <NavMain items={data.navMain} />
      </SidebarContent>
      <SidebarRail />
      <SidebarFooter>
        <NavUser user={user} />
      </SidebarFooter>
    </Sidebar>
  )
}
