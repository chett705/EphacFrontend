import { NavLink } from '../components/NavLink'

export function AdminLayout({ pathname, onNavigate, children }) {
  return (
    <div className="min-h-screen bg-[linear-gradient(135deg,_#0f172a_0%,_#111827_42%,_#1e293b_100%)] text-white">
      <div className="mx-auto grid min-h-screen w-full max-w-7xl gap-6 px-6 py-8 lg:grid-cols-[280px_1fr] lg:px-10">
        <aside className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-[0_24px_80px_rgba(2,6,23,0.5)] backdrop-blur">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
            Ephac Admin
          </p>
          <h1 className="mt-3 text-3xl font-semibold">Control panel</h1>
          <p className="mt-4 text-sm leading-6 text-slate-300">
            Use this area for internal dashboards, moderation tools, and
            management workflows.
          </p>

          <nav className="mt-8 flex flex-wrap gap-2 lg:flex-col lg:items-start">
            <NavLink href="/" isActive={pathname === '/'} onNavigate={onNavigate}>
              Frontend
            </NavLink>
            <NavLink
              href="/admin"
              isActive={pathname === '/admin'}
              onNavigate={onNavigate}
            >
              Dashboard
            </NavLink>
          </nav>
        </aside>

        <main className="rounded-[2rem] border border-white/10 bg-white/6 p-6 shadow-[0_24px_80px_rgba(2,6,23,0.35)] backdrop-blur lg:p-8">
          {children}
        </main>
      </div>
    </div>
  )
}
