import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { cn } from '@/utils/cn'
import { ROUTES } from '@/routes/routeConstants'
import { useAuth } from '@/hooks'
import Logo from '@/components/common/Logo'
import Button from '@/components/ui/Button'

const NAV_LINKS = [
  { to: ROUTES.HOME, label: 'Home', end: true },
  { to: ROUTES.PROPERTIES, label: 'Properties' },
  { to: '#how-it-works', label: 'How it Works', isAnchor: true },
  { to: '#about', label: 'About Us', isAnchor: true },
  { to: '#contact', label: 'Contact', isAnchor: true },
]

function Navbar() {
  const { isAuthenticated, user, logout } = useAuth()
  const [mobileOpen, setMobileOpen] = useState(false)

  const navLinkClass = ({ isActive }) =>
    cn(
      'text-[15px] font-medium transition-colors',
      isActive ? 'text-slate-900' : 'text-slate-600 hover:text-slate-900',
    )

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid h-[72px] grid-cols-[1fr_auto_1fr] items-center">
          <Logo />

          <nav className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((link) =>
              link.isAnchor ? (
                <a
                  key={link.label}
                  href={link.to}
                  className="text-[15px] font-medium text-slate-600 transition hover:text-slate-900"
                >
                  {link.label}
                </a>
              ) : (
                <NavLink
                  key={link.label}
                  to={link.to}
                  end={link.end}
                  className={navLinkClass}
                >
                  {link.label}
                </NavLink>
              ),
            )}
          </nav>

          <div className="flex items-center justify-end gap-3 sm:gap-4">
            {isAuthenticated ? (
              <>
                <span className="hidden text-sm text-slate-600 sm:inline">
                  {user?.name}
                </span>
                <Button variant="outline" size="sm" onClick={logout}>
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Link
                  to={ROUTES.LOGIN}
                  className="hidden text-[15px] font-medium text-slate-700 transition hover:text-slate-900 sm:inline"
                >
                  Login
                </Link>
                <Link to={ROUTES.REGISTER}>
                  <Button size="sm" className="rounded-lg px-5">
                    Register
                  </Button>
                </Link>
              </>
            )}

            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 lg:hidden"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                {mobileOpen ? (
                  <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav className="border-t border-slate-100 py-4 lg:hidden">
            <div className="flex flex-col gap-3">
              {NAV_LINKS.map((link) =>
                link.isAnchor ? (
                  <a
                    key={link.label}
                    href={link.to}
                    onClick={() => setMobileOpen(false)}
                    className="text-[15px] font-medium text-slate-600"
                  >
                    {link.label}
                  </a>
                ) : (
                  <NavLink
                    key={link.label}
                    to={link.to}
                    end={link.end}
                    onClick={() => setMobileOpen(false)}
                    className={navLinkClass}
                  >
                    {link.label}
                  </NavLink>
                ),
              )}
              {!isAuthenticated && (
                <Link
                  to={ROUTES.LOGIN}
                  onClick={() => setMobileOpen(false)}
                  className="text-[15px] font-medium text-slate-700"
                >
                  Login
                </Link>
              )}
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}

export default Navbar
