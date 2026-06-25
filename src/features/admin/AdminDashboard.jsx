import { Card } from '@/components/ui'

function AdminDashboard() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900">Admin Dashboard</h1>
      <p className="mt-2 text-slate-600">
        Platform overview and key metrics at a glance.
      </p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Total Users', value: '0' },
          { label: 'Active Listings', value: '0' },
          { label: 'Pending Approvals', value: '0' },
          { label: 'Reports', value: '0' },
        ].map((stat) => (
          <Card key={stat.label}>
            <p className="text-sm text-slate-500">{stat.label}</p>
            <p className="mt-2 text-3xl font-bold text-slate-900">{stat.value}</p>
          </Card>
        ))}
      </div>
    </div>
  )
}

export default AdminDashboard
