// App shell layout: renders Sidebar.tsx plus the router Outlet for whichever
// child screen is active. Rendered by routes/_app.tsx.
import { Outlet } from '@tanstack/react-router'
import { Sidebar } from './Sidebar'

export function AppShell() {
  return (
    <div className="flex flex-col lg:flex-row h-screen bg-neutral-50">
      <Sidebar />
      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  )
}
