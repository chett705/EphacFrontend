import { useEffect, useState } from 'react'
import { FrontendLayout } from '../layouts/FrontendLayout'
import { AdminLayout } from '../layouts/AdminLayout'
import { HomePage } from '../features/frontend/pages/HomePage'
import { AdminDashboardPage } from '../features/admin/pages/AdminDashboardPage'

function getPathname() {
  return window.location.pathname || '/'
}

function navigateTo(pathname) {
  if (window.location.pathname !== pathname) {
    window.history.pushState({}, '', pathname)
  }

  window.dispatchEvent(new PopStateEvent('popstate'))
}

function NotFoundPage() {
  return (
    <div className="rounded-[2rem] border border-white/50 bg-white/75 p-10 text-center shadow-[0_24px_80px_rgba(15,23,42,0.12)] backdrop-blur">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-700">
        Page not found
      </p>
      <h1 className="mt-4 text-3xl font-semibold text-slate-900">
        This route does not exist yet.
      </h1>
      <button
        type="button"
        onClick={() => navigateTo('/')}
        className="mt-6 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
      >
        Back to frontend
      </button>
    </div>
  )
}

export function AppRouter() {
  const [pathname, setPathname] = useState(getPathname)

  useEffect(() => {
    const handleRouteChange = () => {
      setPathname(getPathname())
    }

    window.addEventListener('popstate', handleRouteChange)

    return () => {
      window.removeEventListener('popstate', handleRouteChange)
    }
  }, [])

  if (pathname === '/') {
    return (
      <FrontendLayout pathname={pathname} onNavigate={navigateTo}>
        <HomePage onNavigate={navigateTo} />
      </FrontendLayout>
    )
  }

  if (pathname === '/admin') {
    return (
      <AdminLayout pathname={pathname} onNavigate={navigateTo}>
        <AdminDashboardPage />
      </AdminLayout>
    )
  }

  return (
    <FrontendLayout pathname={pathname} onNavigate={navigateTo}>
      <NotFoundPage />
    </FrontendLayout>
  )
}
