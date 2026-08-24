'use server'

import { exec } from 'child_process'
import { existsSync, statSync } from 'fs'
import { revalidatePath } from 'next/cache'
import { prisma } from '@/lib/prisma'
import type {
  ActionResult,
  DashboardStats,
  RunData,
  RunDetail,
  RunResult,
  RunStatus,
  ScriptFormInput,
  WorkspaceData,
  WorkspaceDetail,
  WorkspaceFormInput,
} from '@/lib/types'

const OUTPUT_LIMIT = 100_000
const RUN_TIMEOUT_MS = 120_000

function execute(
  command: string,
  cwd: string
): Promise<{ stdout: string; stderr: string; exitCode: number }> {
  return new Promise((resolve) => {
    exec(
      command,
      { cwd, timeout: RUN_TIMEOUT_MS, maxBuffer: 10 * 1024 * 1024 },
      (error, stdout, stderr) => {
        let exitCode = 0
        if (error) {
          exitCode = typeof error.code === 'number' ? error.code : 1
          if (error.killed) {
            stderr = `${stderr}\n[shelldeck] Process killed after ${RUN_TIMEOUT_MS / 1000}s timeout.`
          }
        }
        resolve({ stdout, stderr, exitCode })
      }
    )
  })
}

export async function getWorkspaces(): Promise<WorkspaceData[]> {
  const workspaces = await prisma.workspace.findMany({
    orderBy: { createdAt: 'desc' },
    include: { _count: { select: { scripts: true } } },
  })
  return workspaces.map((w) => ({
    id: w.id,
    name: w.name,
    path: w.path,
    description: w.description,
    scriptCount: w._count.scripts,
    createdAt: w.createdAt.toISOString(),
  }))
}

export async function getWorkspaceById(id: string): Promise<WorkspaceDetail | null> {
  const workspace = await prisma.workspace.findUnique({
    where: { id },
    include: {
      scripts: {
        orderBy: { createdAt: 'desc' },
        include: { runs: { orderBy: { startedAt: 'desc' }, take: 1 } },
      },
    },
  })
  if (!workspace) return null
  return {
    id: workspace.id,
    name: workspace.name,
    path: workspace.path,
    description: workspace.description,
    scripts: workspace.scripts.map((s) => {
      const last = s.runs.length > 0 ? s.runs[0] : null
      return {
        id: s.id,
        name: s.name,
        command: s.command,
        lastRunStatus: last ? (last.status as RunStatus) : null,
        lastRunAt: last ? last.startedAt.toISOString() : null,
      }
    }),
  }
}

export async function createWorkspace(input: WorkspaceFormInput): Promise<ActionResult> {
  const name = input.name.trim()
  const path = input.path.trim()
  if (!name || !path) {
    return { success: false, error: 'Name and directory path are required.' }
  }
  await prisma.workspace.create({
    data: {
      name,
      path,
      description: input.description.trim() ? input.description.trim() : null,
    },
  })
  revalidatePath('/')
  return { success: true }
}

export async function deleteWorkspace(id: string): Promise<ActionResult> {
  await prisma.workspace.delete({ where: { id } })
  revalidatePath('/')
  revalidatePath('/runs')
  return { success: true }
}

export async function createScript(input: ScriptFormInput): Promise<ActionResult> {
  const name = input.name.trim()
  const command = input.command.trim()
  if (!name || !command) {
    return { success: false, error: 'Script name and command are required.' }
  }
  const workspace = await prisma.workspace.findUnique({ where: { id: input.workspaceId } })
  if (!workspace) return { success: false, error: 'Workspace not found.' }
  await prisma.script.create({ data: { name, command, workspaceId: input.workspaceId } })
  revalidatePath(`/workspaces/${input.workspaceId}`)
  return { success: true }
}

export async function deleteScript(id: string): Promise<ActionResult> {
  const script = await prisma.script.findUnique({ where: { id } })
  if (!script) return { success: false, error: 'Script not found.' }
  await prisma.script.delete({ where: { id } })
  revalidatePath(`/workspaces/${script.workspaceId}`)
  revalidatePath('/runs')
  return { success: true }
}

export async function runScript(scriptId: string): Promise<RunResult> {
  const script = await prisma.script.findUnique({
    where: { id: scriptId },
    include: { workspace: true },
  })
  if (!script) return { success: false, error: 'Script not found.' }

  const dir = script.workspace.path
  if (!existsSync(dir)) {
    return { success: false, error: `Mounted directory does not exist on this server: ${dir}` }
  }
  const stats = statSync(dir)
  if (!stats.isDirectory()) {
    return { success: false, error: `Path is not a directory: ${dir}` }
  }

  const run = await prisma.run.create({ data: { scriptId, status: 'running' } })
  const startedAt = Date.now()
  const result = await execute(script.command, dir)
  const status: RunStatus = result.exitCode === 0 ? 'success' : 'failed'

  await prisma.run.update({
    where: { id: run.id },
    data: {
      status,
      exitCode: result.exitCode,
      stdout: result.stdout.slice(0, OUTPUT_LIMIT),
      stderr: result.stderr.slice(0, OUTPUT_LIMIT),
      durationMs: Date.now() - startedAt,
    },
  })

  revalidatePath('/runs')
  revalidatePath(`/workspaces/${script.workspaceId}`)
  revalidatePath('/')
  return { success: true, runId: run.id }
}

export async function getRuns(): Promise<RunData[]> {
  const runs = await prisma.run.findMany({
    orderBy: { startedAt: 'desc' },
    take: 100,
    include: { script: { include: { workspace: true } } },
  })
  return runs.map((r) => ({
    id: r.id,
    status: r.status as RunStatus,
    exitCode: r.exitCode,
    durationMs: r.durationMs,
    startedAt: r.startedAt.toISOString(),
    scriptName: r.script.name,
    scriptCommand: r.script.command,
    workspaceId: r.script.workspaceId,
    workspaceName: r.script.workspace.name,
  }))
}

export async function getRunById(id: string): Promise<RunDetail | null> {
  const run = await prisma.run.findUnique({
    where: { id },
    include: { script: { include: { workspace: true } } },
  })
  if (!run) return null
  return {
    id: run.id,
    status: run.status as RunStatus,
    exitCode: run.exitCode,
    durationMs: run.durationMs,
    startedAt: run.startedAt.toISOString(),
    scriptName: run.script.name,
    scriptCommand: run.script.command,
    workspaceId: run.script.workspaceId,
    workspaceName: run.script.workspace.name,
    workspacePath: run.script.workspace.path,
    stdout: run.stdout,
    stderr: run.stderr,
  }
}

export async function getDashboardStats(): Promise<DashboardStats> {
  const [workspaceCount, scriptCount, runCount, successCount, finishedCount] = await Promise.all([
    prisma.workspace.count(),
    prisma.script.count(),
    prisma.run.count(),
    prisma.run.count({ where: { status: 'success' } }),
    prisma.run.count({ where: { status: { not: 'running' } } }),
  ])
  const successRate = finishedCount > 0 ? Math.round((successCount / finishedCount) * 100) : 0
  return { workspaceCount, scriptCount, runCount, successRate }
}
