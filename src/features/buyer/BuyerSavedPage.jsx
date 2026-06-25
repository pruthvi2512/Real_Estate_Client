import { Card } from '@/components/ui'

function BuyerSavedPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900">Saved Properties</h1>
      <Card className="mt-6">
        <p className="text-slate-600">You have no saved properties yet.</p>
      </Card>
    </div>
  )
}

export default BuyerSavedPage
