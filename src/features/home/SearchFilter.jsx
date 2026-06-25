

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import Button from '@/components/ui/Button'
import Select from '@/components/ui/Select'
import { ROUTES } from '@/routes/routeConstants'
import {
  MAX_PRICE_OPTIONS,
  MIN_PRICE_OPTIONS,
  PLOT_TYPE_OPTIONS,
} from '@/features/home/homeData'

function SearchFilter() {
  const navigate = useNavigate()
  const [filters, setFilters] = useState({
    location: '',
    plotType: '',
    minPrice: '',
    maxPrice: '',
  })

  const handleChange = (field) => (event) => {
    setFilters((prev) => ({ ...prev, [field]: event.target.value }))
  }

  const handleSearch = (event) => {
    event.preventDefault()

    const params = new URLSearchParams()
    if (filters.location) params.set('location', filters.location)
    if (filters.plotType) params.set('type', filters.plotType)
    if (filters.minPrice) params.set('minPrice', filters.minPrice)
    if (filters.maxPrice) params.set('maxPrice', filters.maxPrice)

    const query = params.toString()
    navigate(query ? `${ROUTES.PROPERTIES}?${query}` : ROUTES.PROPERTIES)
    toast.success('Searching properties...')
  }

  return (
    <form
      onSubmit={handleSearch}
      className="mx-auto w-full max-w-5xl rounded-xl border border-slate-100 bg-white px-4 py-3 shadow-[0_8px_30px_rgba(0,0,0,0.08)] sm:px-5"
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="min-w-0 flex-1 border-b border-slate-100 pb-3 lg:border-r lg:border-b-0 lg:pr-4 lg:pb-0">
          <input
            type="text"
            placeholder="Search location..."
            value={filters.location}
            onChange={handleChange('location')}
            className="w-full bg-transparent py-2 text-sm text-slate-700 placeholder:text-slate-400 outline-none"
          />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:flex lg:items-center lg:gap-0">
          <div className="relative border-b border-slate-100 pb-3 sm:border-b-0 sm:pb-0 lg:border-r lg:px-4">
            <Select
              label="Plot Type"
              options={PLOT_TYPE_OPTIONS}
              value={filters.plotType}
              onChange={handleChange('plotType')}
            />
            <ChevronDown className="pointer-events-none absolute top-1/2 right-0 h-4 w-4 -translate-y-1/2 text-slate-400" />
          </div>

          <div className="relative border-b border-slate-100 pb-3 sm:border-b-0 sm:pb-0 lg:border-r lg:px-4">
            <Select
              label="Min Price"
              options={MIN_PRICE_OPTIONS}
              value={filters.minPrice}
              onChange={handleChange('minPrice')}
            />
            <ChevronDown className="pointer-events-none absolute top-1/2 right-0 h-4 w-4 -translate-y-1/2 text-slate-400" />
          </div>

          <div className="relative lg:px-4">
            <Select
              label="Max Price"
              options={MAX_PRICE_OPTIONS}
              value={filters.maxPrice}
              onChange={handleChange('maxPrice')}
            />
            <ChevronDown className="pointer-events-none absolute top-1/2 right-0 h-4 w-4 -translate-y-1/2 text-slate-400" />
          </div>
        </div>

        <Button
          type="submit"
          className="w-full shrink-0 rounded-lg px-8 py-2.5 lg:w-auto"
        >
          Search
        </Button>
      </div>
    </form>
  )
} 

function ChevronDown({ className }) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" className={className} aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.25a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z"
        clipRule="evenodd"
      />
    </svg>
  )
}

export default SearchFilter
