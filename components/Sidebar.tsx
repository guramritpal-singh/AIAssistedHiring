'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  Briefcase,
  Users,
  Video,
  Star,
  Send,
  Settings,
  Zap,
  ChevronRight,
} from 'lucide-react'
import clsx from 'clsx'

const nav = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/jobs', label: 'Jobs', icon: Briefcase, badge: '5' },
  { href: '/candidates', label: 'Candidates', icon: Users, badge: '48' },
  { href: '/interviews', label: 'Interviews', icon: Video, badge: '12' },
  { href: '/shortlist', label: 'Shortlist', icon: Star },
  { href: '/outreach', label: 'Outreach', icon: Send },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="flex flex-col w-60 min-h-screen bg-slate-900 shrink-0">
      {/* Brand */}
      <div className="flex items-center gap-2 px-5 py-5 border-b border-slate-800">
        <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-blue-500">
          <Zap size={16} className="text-white" />
        </div>
        <div>
          <div className="text-white font-semibold text-sm leading-tight">HireAI</div>
          <div className="text-slate-500 text-xs">Autonomous Recruiting</div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {nav.map(({ href, label, icon: Icon, badge }) => {
          const active = pathname === href
          return (
            <Link
              key={href}
              href={href}
              className={clsx('sidebar-link', { active })}
            >
              <Icon size={17} />
              <span className="flex-1">{label}</span>
              {badge && (
                <span className="text-xs bg-slate-800 text-slate-400 rounded-full px-2 py-0.5">
                  {badge}
                </span>
              )}
              {active && <ChevronRight size={14} className="text-blue-400" />}
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="px-3 py-4 border-t border-slate-800">
        <Link href="/settings" className={clsx('sidebar-link', { active: pathname === '/settings' })}>
          <Settings size={17} />
          <span>Settings</span>
        </Link>
        <div className="mt-3 mx-2 p-3 rounded-xl bg-gradient-to-br from-blue-900/60 to-slate-800 border border-blue-800/40">
          <div className="text-xs text-blue-300 font-semibold mb-1">AI Agent Active</div>
          <div className="text-xs text-slate-400">Sourcing 3 roles · 24/7</div>
          <div className="mt-2 w-full bg-slate-700 rounded-full h-1.5">
            <div className="bg-blue-500 h-1.5 rounded-full w-3/4 animate-pulse" />
          </div>
        </div>
      </div>
    </aside>
  )
}
