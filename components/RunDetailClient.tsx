"use client"

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowLeft, RefreshCw } from 'lucide-react'
import StatusBadge from '@/components/StatusBadge'
import OutputBlock from '@/components/OutputBlock'
import { formatDate, formatDuration } from '@/lib/utils'
import type { RunDetail } from '@/lib/types'

interface RunDetailClientProps {
  run: RunDetail
}

export default function RunDetailClient({ run }: RunDetailClientProps) {
  const router = useRouter()

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Link
          href="/runs"
          className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Run history
        </Link>
        {run.status === 'running' && (
          <button type="button" className="btn-ghost" onClick={() => router.refresh()}>
            <RefreshCw className="h-4 w-4" />
            Refresh
          </button>
        )}
      </div>

      <div className="card p-5">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-xl font-semibold text-white">{run.scriptName}</h1>
          <StatusBadge status={run.status} />
        </div>
        <pre className="terminal mt-4">$ {run.scriptCommand}</pre>
        <dl className="mt-4 grid grid-cols-2 gap-4 text-sm sm:grid-cols-4">
          <div>
            <dt className="text-xs uppercase tracking-wider text-slate-500">Workspace</dt>
            <dd className="mt-1">
              <Link href={`/workspaces/${run.workspaceId}`} className="text-accent hover:underline">
                {run.workspaceName}
              </Link>
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wider text-slate-500">Exit code</dt>
            <dd className="mt-1 font-mono text-slate-200">
              {run.exitCode === null ? '—' : run.exitCode}
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wider text-slate-500">Duration</dt>
            <dd className="mt-1 text-slate-200">{formatDuration(run.durationMs)}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wider text-slate-500">Started</dt>
            <dd className="mt-1 text-slate-200">{formatDate(run.startedAt)}</dd>
          </div>
        </dl>
        <p className="mt-4 font-mono text-xs text-slate-500">cwd: {run.workspacePath}</p>
      </div>

      <OutputBlock title="stdout" content={run.stdout} emptyText="(no standard output)" />
      <OutputBlock title="stderr" content={run.stderr} emptyText="(no error output)" />
    </div>
  )
}
