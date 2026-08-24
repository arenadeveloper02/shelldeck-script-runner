"use client"

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Play, Plus, Trash2, TerminalSquare } from 'lucide-react'
import { createScript, deleteScript, deleteWorkspace, runScript } from '@/lib/actions'
import { formatDate } from '@/lib/utils'
import StatusBadge from '@/components/StatusBadge'
import type { WorkspaceDetail } from '@/lib/types'

interface WorkspaceClientProps {
  workspace: WorkspaceDetail
}

export default function WorkspaceClient({ workspace }: WorkspaceClientProps) {
  const router = useRouter()
  const [showForm, setShowForm] = useState(false)
  const [name, setName] = useState('')
  const [command, setCommand] = useState('')
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [runningId, setRunningId] = useState<string | null>(null)

  const handleAddScript = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSaving(true)
    setError('')
    const result = await createScript({ workspaceId: workspace.id, name, command })
    setSaving(false)
    if (!result.success) {
      setError(result.error ?? 'Failed to add script.')
      return
    }
    setName('')
    setCommand('')
    setShowForm(false)
    router.refresh()
  }

  const handleRun = async (scriptId: string) => {
    setRunningId(scriptId)
    setError('')
    const result = await runScript(scriptId)
    setRunningId(null)
    if (result.success && result.runId) {
      router.push(`/runs/${result.runId}`)
    } else {
      setError(result.error ?? 'Run failed to start.')
    }
  }

  const handleDeleteScript = async (scriptId: string) => {
    const result = await deleteScript(scriptId)
    if (!result.success) {
      setError(result.error ?? 'Failed to delete script.')
      return
    }
    router.refresh()
  }

  const handleDeleteWorkspace = async () => {
    const result = await deleteWorkspace(workspace.id)
    if (result.success) router.push('/')
    else setError(result.error ?? 'Failed to delete workspace.')
  }

  return (
    <div className="space-y-6">
      <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-white">
        <ArrowLeft className="h-4 w-4" />
        All workspaces
      </Link>

      <div className="card p-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-xl font-semibold text-white">{workspace.name}</h1>
            <p className="mt-1 font-mono text-xs text-slate-400">{workspace.path}</p>
            {workspace.description && (
              <p className="mt-2 text-sm text-slate-400">{workspace.description}</p>
            )}
          </div>
          <div className="flex gap-2">
            <button type="button" className="btn-primary" onClick={() => setShowForm((v) => !v)}>
              <Plus className="h-4 w-4" />
              Add script
            </button>
            <button type="button" className="btn-ghost text-red-400" onClick={handleDeleteWorkspace}>
              <Trash2 className="h-4 w-4" />
              Remove
            </button>
          </div>
        </div>
      </div>

      {error && (
        <div className="rounded-md border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-400">
          {error}
        </div>
      )}

      {showForm && (
        <form onSubmit={handleAddScript} className="card space-y-4 p-5">
          <h2 className="font-medium text-white">New analysis script</h2>
          <div>
            <label className="mb-1 block text-xs text-slate-400">Script name</label>
            <input
              className="input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Line count report"
              required
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-slate-400">Shell command</label>
            <textarea
              className="input min-h-24 font-mono"
              value={command}
              onChange={(e) => setCommand(e.target.value)}
              placeholder={'find . -name "*.ts" | xargs wc -l | sort -rn | head -20'}
              required
            />
            <p className="mt-1 text-xs text-slate-500">
              Runs with the workspace directory as the working directory. 120s timeout.
            </p>
          </div>
          <div className="flex gap-3">
            <button type="submit" className="btn-primary" disabled={saving}>
              {saving ? 'Saving…' : 'Add script'}
            </button>
            <button type="button" className="btn-ghost" onClick={() => setShowForm(false)}>
              Cancel
            </button>
          </div>
        </form>
      )}

      {workspace.scripts.length === 0 ? (
        <div className="card flex flex-col items-center justify-center py-16 text-center">
          <TerminalSquare className="h-10 w-10 text-slate-600" />
          <p className="mt-4 font-medium text-slate-300">No scripts yet</p>
          <p className="mt-1 text-sm text-slate-500">Add an analysis command to run in this directory.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {workspace.scripts.map((s) => (
            <div key={s.id} className="card flex flex-wrap items-center justify-between gap-4 p-4">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-3">
                  <span className="font-medium text-white">{s.name}</span>
                  {s.lastRunStatus && <StatusBadge status={s.lastRunStatus} />}
                </div>
                <p className="mt-1 truncate font-mono text-xs text-slate-400">{s.command}</p>
                {s.lastRunAt && (
                  <p className="mt-1 text-xs text-slate-500">Last run {formatDate(s.lastRunAt)}</p>
                )}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  className="btn-primary"
                  disabled={runningId !== null}
                  onClick={() => handleRun(s.id)}
                >
                  <Play className="h-4 w-4" />
                  {runningId === s.id ? 'Running…' : 'Run'}
                </button>
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => handleDeleteScript(s.id)}
                  aria-label={`Delete ${s.name}`}
                >
                  <Trash2 className="h-4 w-4 text-red-400" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
