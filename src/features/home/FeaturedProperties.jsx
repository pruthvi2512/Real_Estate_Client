import { Link } from 'react-router-dom'
import PropertyCard from '@/components/common/PropertyCard'
import { FEATURED_PROPERTIES } from '@/features/home/homeData'
import { ROUTES } from '@/routes/routeConstants'

function FeaturedProperties() {
  return (
    <section id="about" className="bg-white py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-slate-900 sm:text-[1.75rem]">
            Featured Properties
          </h2>
          <Link
            to={ROUTES.PROPERTIES}
            className="text-sm font-semibold text-brand-600 transition hover:text-brand-700"
          >
            View all
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {FEATURED_PROPERTIES.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default FeaturedProperties
