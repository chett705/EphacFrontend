export function NavLink({ href, isActive, onNavigate, children }) {
  const baseClassName =
    'rounded-full px-4 py-2 text-sm font-medium transition duration-200'
  const activeClassName = isActive
    ? 'bg-slate-900 text-white shadow-lg shadow-slate-900/20'
    : 'text-slate-700 hover:bg-slate-900/8 hover:text-slate-900'

  const handleClick = (event) => {
    event.preventDefault()
    onNavigate(href)
  }

  return (
    <a
      href={href}
      onClick={handleClick}
      className={`${baseClassName} ${activeClassName}`}
    >
      {children}
    </a>
  )
}
