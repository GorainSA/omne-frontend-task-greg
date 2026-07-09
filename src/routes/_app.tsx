// Pathless layout route: renders AppShell.tsx (sidebar + Outlet) for every
// child screen under src/routes/_app.*.
import { createFileRoute } from '@tanstack/react-router'
import { AppShell } from '../components/layout/AppShell'

export const Route = createFileRoute('/_app')({
  component: AppShell,
})
