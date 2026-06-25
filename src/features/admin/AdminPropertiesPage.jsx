import { Card } from '@/components/ui'

function AdminPropertiesPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900">Property Management</h1>
      <Card className="mt-6">
        <p className="text-slate-600">
          Moderate and approve property listings from this panel.
        </p>
      </Card>
    </div>
  )
}

export default AdminPropertiesPage
