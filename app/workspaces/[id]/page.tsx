import { notFound } from 'next/navigation'
import WorkspaceClient from '@/components/WorkspaceClient'
import { getWorkspaceById } from '@/lib/actions'

export const dynamic = 'force-dynamic'

export default async function WorkspacePage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const workspace = await getWorkspaceById(id)
  if (!workspace) notFound()
  return <WorkspaceClient workspace={workspace} />
}
