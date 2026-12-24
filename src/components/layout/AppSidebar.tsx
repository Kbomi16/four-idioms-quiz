'use client'

import {
  Calendar,
  CircuitBoard,
  BookOpen,
  FileText,
  Home,
  Inbox,
  Search,
  Settings,
} from 'lucide-react'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
} from '@/components/ui/sidebar'
import Link from 'next/link'
import NavMenu from './NavMenu'

export type NavMenuItem = {
  title: string
  url: string
  icon?: React.ReactNode
  isActive?: boolean
  items?: NavMenuItem[]
}

export type NavProjectItem = {
  name: string
  logo: React.ReactNode
}

// 메뉴 목록
const menuItems: NavMenuItem[] = [
  {
    title: '홈',
    url: '/',
    icon: <Home className="size-4" />,
  },
  {
    title: '메뉴',
    url: '#',
    icon: <CircuitBoard className="size-4" />,
    isActive: true,
    items: [
      { title: '메뉴1', url: '/menu/menu1' },
      { title: '메뉴2', url: '/menu/menu2' },
    ],
  },
  {
    title: '문서',
    url: '#',
    isActive: true,
    icon: <BookOpen className="size-4" />,
    items: [{ title: '문서1', url: '/doc/document1' }],
  },
]

export default function AppSidebar() {
  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="flex h-14 flex-row items-center justify-between p-2 group-data-[collapsible=icon]:justify-center">
        <Link
          href="/"
          className="px-2 font-bold group-data-[collapsible=icon]:hidden"
        >
          KROFFLE DASH
        </Link>
        <SidebarTrigger className="cursor-pointer" />
      </SidebarHeader>
      <SidebarContent className="border-t">
        {/* 메뉴 목록 */}
        <NavMenu items={menuItems} />
      </SidebarContent>
    </Sidebar>
  )
}
