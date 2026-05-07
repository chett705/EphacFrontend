import { NavLink } from '../components/NavLink'

export function FrontendLayout({ pathname, onNavigate, children }) {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(14,165,233,0.2),_transparent_30%),linear-gradient(180deg,_#f8fafc_0%,_#e2e8f0_100%)] text-slate-900">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-6 py-8 lg:px-10">
        <header className="flex flex-col gap-5 rounded-[2rem] border border-white/60 bg-white/70 px-6 py-5 shadow-[0_20px_70px_rgba(15,23,42,0.08)] backdrop-blur md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-700">
              Ephac
            </p>
            <h1 className="mt-2 text-2xl font-semibold">Frontend workspace</h1>
          </div>

          <nav className="flex flex-wrap items-center gap-2">
            <NavLink href="/" isActive={pathname === '/'} onNavigate={onNavigate}>
              Frontend
            </NavLink>
            <NavLink
              href="/admin"
              isActive={pathname === '/admin'}
              onNavigate={onNavigate}
            >
              Admin
            </NavLink>
          </nav>
        </header>

        <main className="flex-1 py-8">{children}</main>
      </div>
    </div>
  )
}
