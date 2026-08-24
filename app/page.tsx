import DashboardClient from '@/components/DashboardClient'
import { getDashboardStats, getWorkspaces } from '@/lib/actions'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const [workspaces, stats] = await Promise.all([getWorkspaces(), getDashboardStats()])
  return <DashboardClient workspaces={workspaces} stats={stats} />
}
