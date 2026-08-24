import { notFound } from 'next/navigation'
import RunDetailClient from '@/components/RunDetailClient'
import { getRunById } from '@/lib/actions'

export const dynamic = 'force-dynamic'

export default async function RunDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const run = await getRunById(id)
  if (!run) notFound()
  return <RunDetailClient run={run} />
}
