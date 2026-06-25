import { Card } from '@/components/ui'

function SellerListingsPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900">My Listings</h1>
      <Card className="mt-6">
        <p className="text-slate-600">You have no listings yet.</p>
      </Card>
    </div>
  )
}

export default SellerListingsPage
