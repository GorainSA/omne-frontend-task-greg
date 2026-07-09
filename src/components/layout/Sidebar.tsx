// Nav sidebar (top bar on small screens). Rendered by AppShell.tsx.
import { Link, useRouterState } from '@tanstack/react-router'
import { Activity, Home, Settings, Users } from 'lucide-react'
import { cn } from '../../lib/cn'

const navItems = [
  { to: '/', label: 'Feed', icon: Home },
  { to: '/my-updates', label: 'My Updates', icon: Activity },
  { to: '/team', label: 'Team', icon: Users },
  { to: '/settings', label: 'Settings', icon: Settings },
] as const

export function Sidebar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname })

  function isActive(to: string) {
    return to === '/' ? pathname === '/' : pathname.startsWith(to)
  }

  return (
    <aside className="flex flex-row lg:flex-col w-full lg:w-64 h-16 lg:h-screen bg-white border-b lg:border-b-0 lg:border-r border-neutral-200 shrink-0">
      <div className="hidden lg:block p-6 border-b border-neutral-200">
        <h1 className="flex items-center gap-2">
          <Activity className="w-6 h-6 text-primary-600" />
          <span className="text-xl text-neutral-900">Pulse</span>
        </h1>
      </div>

      <nav className="flex-1 px-2 lg:p-4">
        <ul className="flex flex-row lg:flex-col h-full lg:h-auto items-stretch justify-around lg:justify-start gap-0 lg:gap-1 lg:space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon
            const active = isActive(item.to)

            return (
              <li key={item.to} className="flex lg:block">
                <Link
                  to={item.to}
                  className={cn(
                    'flex flex-col lg:flex-row items-center justify-center lg:justify-start gap-0.5 lg:gap-3 px-2 lg:px-3 py-2 rounded-lg transition-colors text-xs lg:text-base',
                    active
                      ? 'bg-primary-50 text-primary-700'
                      : 'text-neutral-700 hover:bg-neutral-100',
                  )}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </aside>
  )
}
