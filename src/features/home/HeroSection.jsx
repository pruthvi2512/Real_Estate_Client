import SearchFilter from '@/features/home/SearchFilter'
import { HERO_IMAGE } from '@/features/home/homeData'
import { LocationPinIcon } from '@/features/home/icons'

function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[52%] lg:block">
        <img
          src={HERO_IMAGE}
          alt=""
          className="h-full w-full object-cover"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/75 to-white/10" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center lg:grid-cols-2">
          <div className="max-w-xl py-12 lg:py-20 lg:pb-28">
            <h1 className="text-[2rem] leading-[1.15] font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              Find Your Perfect{' '}
              <span className="text-brand-600">Open Plot</span> for Your Future
            </h1>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-slate-500 sm:text-base">
              Discover verified open plots in prime locations. Book a site visit
              and make the right investment.
            </p>
          </div>

          <div className="relative min-h-[260px] lg:min-h-[380px]">
            <div className="absolute inset-0 overflow-hidden rounded-xl lg:hidden">
              <img
                src={HERO_IMAGE}
                alt="Open plot in a green landscape"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white/30 to-transparent" />
            </div>

            <div className="absolute top-1/2 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
              <div className="relative flex h-[104px] w-[104px] items-center justify-center sm:h-[120px] sm:w-[120px]">
                <div className="absolute inset-0 rounded-md border-2 border-dashed border-white/95" />
                <LocationPinIcon />
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-20 pb-12 lg:-mt-10 lg:pb-16">
          <SearchFilter />
        </div>
      </div>
    </section>
  )
}

export default HeroSection
