import Link from 'next/link'
import { Terminal, History, LayoutDashboard } from 'lucide-react'

export default function Navbar() {
  return (
    <header className="sticky top-0 z-10 border-b border-edge bg-panel/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2 font-semibold text-white">
          <Terminal className="h-5 w-5 text-accent" />
          <span>ShellDeck</span>
        </Link>
        <nav className="flex items-center gap-1 text-sm">
          <Link
            href="/"
            className="flex items-center gap-1.5 rounded-md px-3 py-1.5 text-slate-300 transition hover:bg-edge hover:text-white"
          >
            <LayoutDashboard className="h-4 w-4" />
            Workspaces
          </Link>
          <Link
            href="/runs"
            className="flex items-center gap-1.5 rounded-md px-3 py-1.5 text-slate-300 transition hover:bg-edge hover:text-white"
          >
            <History className="h-4 w-4" />
            Run history
          </Link>
        </nav>
      </div>
    </header>
  )
}
