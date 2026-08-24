"use client"

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { FolderOpen, Plus, FileCode2, Activity, CheckCircle2, Layers } from 'lucide-react'
import { createWorkspace } from '@/lib/actions'
import { formatDate } from '@/lib/utils'
import type { DashboardStats, WorkspaceData } from '@/lib/types'

interface DashboardClientProps {
  workspaces: WorkspaceData[]
  stats: DashboardStats
}

export default function DashboardClient({ workspaces, stats }: DashboardClientProps) {
  const router = useRouter()
  const [showForm, setShowForm] = useState(false)
  const [name, setName] = useState('')
  const [path, setPath] = useState('')
  const [description, setDescription] = useState('')
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSaving(true)
    setError('')
    const result = await createWorkspace({ name, path, description })
    setSaving(false)
    if (!result.success) {
      setError(result.error ?? 'Failed to create workspace.')
      return
    }
    setName('')
    setPath('')
    setDescription('')
    setShowForm(false)
    router.refresh()
  }

  const statCards = [
    { label: 'Workspaces', value: String(stats.workspaceCount), icon: Layers },
    { label: 'Scripts', value: String(stats.scriptCount), icon: FileCode2 },
    { label: 'Total runs', value: String(stats.runCount), icon: Activity },
    { label: 'Success rate', value: `${stats.successRate}%`, icon: CheckCircle2 },
  ]

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-white">Workspaces</h1>
          <p className="mt-1 text-sm text-slate-400">
            Mount a directory and run analysis commands against it.
          </p>
        </div>
        <button type="button" className="btn-primary" onClick={() => setShowForm((v) => !v)}>
          <Plus className="h-4 w-4" />
          Mount directory
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {statCards.map((s) => (
          <div key={s.label} className="card p-4">
            <div className="flex items-center gap-2 text-slate-400">
              <s.icon className="h-4 w-4" />
              <span className="text-xs uppercase tracking-wider">{s.label}</span>
            </div>
            <p className="mt-2 text-2xl font-semibold text-white">{s.value}</p>
          </div>
        ))}
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="card space-y-4 p-5">
          <h2 className="font-medium text-white">New workspace</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs text-slate-400">Name</label>
              <input
                className="input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="my-project"
                required
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-slate-400">Directory path (on server)</label>
              <input
                className="input font-mono"
                value={path}
                onChange={(e) => setPath(e.target.value)}
                placeholder="/var/data/my-project"
                required
              />
            </div>
          </div>
          <div>
            <label className="mb-1 block text-xs text-slate-400">Description (optional)</label>
            <input
              className="input"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Static analysis target for the data pipeline"
            />
          </div>
          {error && <p className="text-sm text-red-400">{error}</p>}
          <div className="flex gap-3">
            <button type="submit" className="btn-primary" disabled={saving}>
              {saving ? 'Saving…' : 'Create workspace'}
            </button>
            <button type="button" className="btn-ghost" onClick={() => setShowForm(false)}>
              Cancel
            </button>
          </div>
        </form>
      )}

      {workspaces.length === 0 ? (
        <div className="card flex flex-col items-center justify-center py-16 text-center">
          <FolderOpen className="h-10 w-10 text-slate-600" />
          <p className="mt-4 font-medium text-slate-300">No workspaces yet</p>
          <p className="mt-1 text-sm text-slate-500">
            Mount a directory to start running analysis commands.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {workspaces.map((w) => (
            <Link
              key={w.id}
              href={`/workspaces/${w.id}`}
              className="card block p-5 transition hover:border-accent"
            >
              <div className="flex items-center gap-2">
                <FolderOpen className="h-5 w-5 text-accent" />
                <span className="font-medium text-white">{w.name}</span>
              </div>
              <p className="mt-2 truncate font-mono text-xs text-slate-400">{w.path}</p>
              {w.description && (
                <p className="mt-2 text-sm text-slate-400">{w.description}</p>
              )}
              <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
                <span>
                  {w.scriptCount} script{w.scriptCount === 1 ? '' : 's'}
                </span>
                <span>Added {formatDate(w.createdAt)}</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
