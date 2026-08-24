export type RunStatus = 'running' | 'success' | 'failed'

export interface ActionResult {
  success: boolean
  error?: string
}

export interface RunResult {
  success: boolean
  error?: string
  runId?: string
}

export interface WorkspaceFormInput {
  name: string
  path: string
  description: string
}

export interface ScriptFormInput {
  workspaceId: string
  name: string
  command: string
}

export interface WorkspaceData {
  id: string
  name: string
  path: string
  description: string | null
  scriptCount: number
  createdAt: string
}

export interface ScriptData {
  id: string
  name: string
  command: string
  lastRunStatus: RunStatus | null
  lastRunAt: string | null
}

export interface WorkspaceDetail {
  id: string
  name: string
  path: string
  description: string | null
  scripts: ScriptData[]
}

export interface RunData {
  id: string
  status: RunStatus
  exitCode: number | null
  durationMs: number | null
  startedAt: string
  scriptName: string
  scriptCommand: string
  workspaceId: string
  workspaceName: string
}

export interface RunDetail extends RunData {
  stdout: string
  stderr: string
  workspacePath: string
}

export interface DashboardStats {
  workspaceCount: number
  scriptCount: number
  runCount: number
  successRate: number
}
