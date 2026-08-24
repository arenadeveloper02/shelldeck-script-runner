interface OutputBlockProps {
  title: string
  content: string
  emptyText: string
}

export default function OutputBlock({ title, content, emptyText }: OutputBlockProps) {
  return (
    <section>
      <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
        {title}
      </h3>
      <pre className="terminal">{content.trim() ? content : emptyText}</pre>
    </section>
  )
}
