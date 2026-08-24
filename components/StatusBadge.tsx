import type { RunStatus } from '@/lib/types'

interface StatusBadgeProps {
  status: RunStatus
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  const styles: Record<RunStatus, string> = {
    running: 'bg-amber-500/15 text-amber-400 border-amber-500/40',
    success: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/40',
    failed: 'bg-red-500/15 text-red-400 border-red-500/40',
  }
  const labels: Record<RunStatus, string> = {
    running: 'Running',
    success: 'Success',
    failed: 'Failed',
  }
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium ${styles[status]}`}
    >
      {labels[status]}
    </span>
  )
}
