import RunsClient from '@/components/RunsClient'
import { getRuns } from '@/lib/actions'

export const dynamic = 'force-dynamic'

export default async function RunsPage() {
  const runs = await getRuns()
  return <RunsClient runs={runs} />
}
