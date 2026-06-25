import { Card } from '@/components/ui'

function SellerDashboard() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900">Seller Dashboard</h1>
      <p className="mt-2 text-slate-600">
        Manage your property listings and track performance.
      </p>

      <div className="mt-8 grid gap-6 sm:grid-cols-3">
        {[
          { label: 'Active Listings', value: '0' },
          { label: 'Total Views', value: '0' },
          { label: 'Inquiries Received', value: '0' },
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

export default SellerDashboard
