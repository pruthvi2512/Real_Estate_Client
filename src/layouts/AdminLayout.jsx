import { NavLink, Outlet } from 'react-router-dom'
import { cn } from '@/utils/cn'
import { ROUTES } from '@/routes/routeConstants'
import { useAuth } from '@/hooks'
import Button from '@/components/ui/Button'

const adminNavItems = [
  { to: ROUTES.ADMIN.DASHBOARD, label: 'Dashboard' },
  { to: ROUTES.ADMIN.USERS, label: 'Users' },
  { to: ROUTES.ADMIN.PROPERTIES, label: 'Properties' },
  { to: ROUTES.ADMIN.REPORTS, label: 'Reports' },
]

function AdminLayout() {
  const { user, logout } = useAuth()

  const linkClass = ({ isActive }) =>
    cn(
      'block rounded-lg px-3 py-2 text-sm font-medium transition-colors',
      isActive
        ? 'bg-primary-50 text-primary-700'
        : 'text-slate-600 hover:bg-slate-100',
    )

  return (
    <div className="flex min-h-screen bg-slate-50">
      <aside className="hidden w-64 flex-shrink-0 border-r border-slate-200 bg-white lg:block">
        <div className="border-b border-slate-200 p-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
            Admin Portal
          </p>
          <p className="mt-1 font-medium text-slate-900">{user?.name}</p>
        </div>
        <nav className="space-y-1 p-4">
          {adminNavItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={linkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="border-t border-slate-200 p-4">
          <Button variant="outline" size="sm" className="w-full" onClick={logout}>
            Logout
          </Button>
        </div>
      </aside>

      <div className="flex flex-1 flex-col">
        <header className="border-b border-slate-200 bg-white px-6 py-4 lg:hidden">
          <p className="font-semibold text-slate-900">Admin Dashboard</p>
        </header>
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default AdminLayout
