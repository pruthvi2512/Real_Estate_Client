import { Card } from '@/components/ui'

function BuyerDashboard() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900">Buyer Dashboard</h1>
      <p className="mt-2 text-slate-600">
        Track saved properties and manage your inquiries.
      </p>

      <div className="mt-8 grid gap-6 sm:grid-cols-3">
        {[
          { label: 'Saved Properties', value: '0' },
          { label: 'Active Inquiries', value: '0' },
          { label: 'Viewed Listings', value: '0' },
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

export default BuyerDashboard
