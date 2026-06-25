import { WHY_CHOOSE_FEATURES } from '@/features/home/homeData'
import { FeatureIcon } from '@/features/home/icons'

function WhyChooseSection() {
  return (
    <section id="how-it-works" className="border-t border-slate-100 bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-2xl font-bold text-slate-900 sm:text-[1.75rem]">
          Why Choose PlotFindr?
        </h2>

        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {WHY_CHOOSE_FEATURES.map((feature) => (
            <div key={feature.id} className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-brand-50">
                <FeatureIcon name={feature.icon} />
              </div>
              <h3 className="text-base font-bold text-slate-900">{feature.title}</h3>
              <p className="mt-2 max-w-[220px] text-sm leading-relaxed text-slate-500">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhyChooseSection
