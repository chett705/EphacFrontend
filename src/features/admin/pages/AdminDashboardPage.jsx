const metrics = [
  { label: 'Users', value: '1,248', change: '+12%' },
  { label: 'Orders', value: '320', change: '+8%' },
  { label: 'Tickets', value: '17', change: '-5%' },
]

const tasks = [
  'Connect real admin APIs and authentication.',
  'Add nested admin pages such as users, reports, and settings.',
  'Protect admin routes before deployment.',
]

export function AdminDashboardPage() {
  return (
    <section className="space-y-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
          Dashboard
        </p>
        <h2 className="mt-3 text-3xl font-semibold">Admin overview</h2>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-300">
          This section is ready to become your internal management surface,
          separate from the public-facing frontend.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {metrics.map((metric) => (
          <article
            key={metric.label}
            className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5"
          >
            <p className="text-sm text-slate-400">{metric.label}</p>
            <div className="mt-4 flex items-end justify-between gap-3">
              <strong className="text-3xl font-semibold text-white">
                {metric.value}
              </strong>
              <span className="rounded-full bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-300">
                {metric.change}
              </span>
            </div>
          </article>
        ))}
      </div>

      <div className="rounded-[1.75rem] border border-white/10 bg-slate-950/30 p-6">
        <h3 className="text-xl font-semibold text-white">Next setup ideas</h3>
        <div className="mt-4 space-y-3 text-sm leading-6 text-slate-300">
          {tasks.map((task) => (
            <p key={task}>{task}</p>
          ))}
        </div>
      </div>
    </section>
  )
}
