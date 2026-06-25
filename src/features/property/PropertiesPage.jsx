import { Card } from '@/components/ui'
import { LoadingSpinner } from '@/components/common'
import { useGetPropertiesQuery } from '@/features/property/propertyApi'
import { formatCurrency } from '@/utils/formatters'

function PropertiesPage() {
  const { data, isLoading, isError } = useGetPropertiesQuery()

  if (isLoading) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  if (isError) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 text-center">
        <p className="text-slate-600">
          Unable to load properties. Connect your API server to see listings.
        </p>
      </div>
    )
  }

  const properties = data?.data || []

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Properties</h1>
        <p className="mt-2 text-slate-600">
          Browse available listings from verified sellers.
        </p>
      </div>

      {properties.length === 0 ? (
        <Card>
          <p className="text-center text-slate-600">No properties found yet.</p>
        </Card>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {properties.map((property) => (
            <Card key={property.id} className="p-0 overflow-hidden">
              <div className="aspect-video bg-slate-200" />
              <div className="p-4">
                <h3 className="font-semibold text-slate-900">{property.title}</h3>
                <p className="mt-1 text-sm text-slate-500">{property.location}</p>
                <p className="mt-2 text-lg font-bold text-primary-600">
                  {formatCurrency(property.price)}
                </p>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

export default PropertiesPage
