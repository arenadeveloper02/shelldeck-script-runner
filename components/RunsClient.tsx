"use client"

import Link from 'next/link'
import { History } from 'lucide-react'
import StatusBadge from '@/components/StatusBadge'
import { formatDate, formatDuration, truncate } from '@/lib/utils'
import type { RunData } from '@/lib/types'

interface RunsClientProps {
  runs: RunData[]
}

export default function RunsClient({ runs }: RunsClientProps) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-white">Run history</h1>
        <p className="mt-1 text-sm text-slate-400">The last 100 executions across all workspaces.</p>
      </div>

      {runs.length === 0 ? (
        <div className="card flex flex-col items-center justify-center py-16 text-center">
          <History className="h-10 w-10 text-slate-600" />
          <p className="mt-4 font-medium text-slate-300">No runs yet</p>
          <p className="mt-1 text-sm text-slate-500">
            Open a workspace and execute a script to see results here.
          </p>
        </div>
      ) : (
        <div className="card overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-edge text-xs uppercase tracking-wider text-slate-500">
                <th className="px-4 py-3">Script</th>
                <th className="px-4 py-3">Workspace</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Exit</th>
                <th className="px-4 py-3">Duration</th>
                <th className="px-4 py-3">Started</th>
              </tr>
            </thead>
            <tbody>
              {runs.map((r) => (
                <tr key={r.id} className="border-b border-edge/60 last:border-0 hover:bg-edge/30">
                  <td className="px-4 py-3">
                    <Link href={`/runs/${r.id}`} className="font-medium text-accent hover:underline">
                      {r.scriptName}
                    </Link>
                    <p className="mt-0.5 font-mono text-xs text-slate-500">
                      {truncate(r.scriptCommand, 60)}
                    </p>
                  </td>
                  <td className="px-4 py-3 text-slate-300">
                    <Link href={`/workspaces/${r.workspaceId}`} className="hover:underline">
                      {r.workspaceName}
                    </Link>
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={r.status} />
                  </td>
                  <td className="px-4 py-3 font-mono text-slate-300">
                    {r.exitCode === null ? '—' : r.exitCode}
                  </td>
                  <td className="px-4 py-3 text-slate-300">{formatDuration(r.durationMs)}</td>
                  <td className="px-4 py-3 text-slate-400">{formatDate(r.startedAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
