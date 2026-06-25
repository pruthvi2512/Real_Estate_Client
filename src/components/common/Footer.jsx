import Logo from '@/components/common/Logo'

function Footer() {
  return (
    <footer id="contact" className="border-t border-slate-100 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <Logo />
          <p className="text-sm text-slate-500">
            &copy; {new Date().getFullYear()} PlotFindr. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
