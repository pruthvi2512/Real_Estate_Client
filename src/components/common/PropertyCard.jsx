import { useState } from 'react'
import toast from 'react-hot-toast'
import Button from '@/components/ui/Button'
import { formatIndianCurrency } from '@/utils/formatters'
import { HeartIcon } from '@/features/home/icons'

function PropertyCard({ property, onBookVisit }) {
  const [isFavorite, setIsFavorite] = useState(false)

  const handleFavorite = () => {
    setIsFavorite((prev) => !prev)
    toast.success(isFavorite ? 'Removed from favorites' : 'Added to favorites')
  }

  const handleBookVisit = () => {
    if (onBookVisit) {
      onBookVisit(property)
    } else {
      toast.success(`Visit booking requested for ${property.title}`)
    }
  }

  return (
    <article className="overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm transition-shadow hover:shadow-md">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={property.image}
          alt={property.title}
          className="h-full w-full object-cover"
          loading="lazy"
        />

        {property.verified && (
          <span className="absolute top-3 left-3 rounded-md bg-brand-600 px-2.5 py-1 text-xs font-semibold text-white">
            Verified
          </span>
        )}

        <button
          type="button"
          onClick={handleFavorite}
          aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-slate-500 shadow-sm transition hover:text-red-500"
        >
          <HeartIcon filled={isFavorite} className={isFavorite ? 'text-red-500' : ''} />
        </button>
      </div>

      <div className="p-4">
        <h3 className="text-base font-bold text-slate-900">{property.title}</h3>
        <p className="mt-1 text-sm text-slate-500">{property.location}</p>

        <div className="mt-3 flex items-center justify-between">
          <span className="text-lg font-bold text-brand-600">
            {formatIndianCurrency(property.price)}
          </span>
          <span className="text-sm text-slate-500">
            {property.area.toLocaleString('en-IN')} sq.ft
          </span>
        </div>

        <Button
          type="button"
          onClick={handleBookVisit}
          className="mt-4 w-full rounded-lg py-2.5"
        >
          Book Visit
        </Button>
      </div>
    </article>
  )
}

export default PropertyCard
