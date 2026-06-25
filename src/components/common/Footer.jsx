import { Link } from 'react-router-dom'
import Logo from '@/components/common/Logo'

function Footer() {
  return (
    <footer
      id="contact"
      className="border-t border-slate-100 bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* CTA Section */}
        <div className="mb-12 flex flex-col items-center justify-between gap-6 rounded-2xl bg-gradient-to-r from-green-50 via-white to-green-50 p-6 shadow-sm lg:flex-row">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-green-100">
              🌳
            </div>

            <div>
              <h3 className="text-xl font-bold text-slate-900">
                Ready to find your perfect plot?
              </h3>

              <p className="mt-1 text-sm text-slate-600">
                Explore verified open plots in your desired location.
              </p>
            </div>
          </div>

          <button
            className="
              rounded-lg
              bg-green-600
              px-6
              py-3
              font-medium
              text-white
              transition
              hover:bg-green-700
            "
          >
            Explore Properties →
          </button>
        </div>

        {/* Footer Links */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-5">
          {/* Company */}
          <div>
            <Logo />

            <p className="mt-4 text-sm leading-6 text-slate-600">
              Your trusted platform to find and book verified open plots in
              prime locations.
            </p>

            <div className="mt-5 flex gap-3">
              <a
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-600 transition hover:bg-green-100"
              >
                📘
              </a>

              <a
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-600 transition hover:bg-green-100"
              >
                🐦
              </a>

              <a
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-600 transition hover:bg-green-100"
              >
                📷
              </a>

              <a
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-600 transition hover:bg-green-100"
              >
                💼
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 font-semibold text-slate-900">
              Quick Links
            </h4>

            <ul className="space-y-3 text-sm text-slate-600">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/properties">Properties</Link></li>
              <li><Link to="/how-it-works">How It Works</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h4 className="mb-4 font-semibold text-slate-900">
              Popular Locations
            </h4>

            <ul className="space-y-3 text-sm text-slate-600">
              <li>Bangalore</li>
              <li>Hyderabad</li>
              <li>Chennai</li>
              <li>Pune</li>
              <li>Mumbai</li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="mb-4 font-semibold text-slate-900">
              Support
            </h4>

            <ul className="space-y-3 text-sm text-slate-600">
              <li>
                <a href="#">Help Center</a>
              </li>

              <li>
                <a href="#">Terms & Conditions</a>
              </li>

              <li>
                <a href="#">Privacy Policy</a>
              </li>

              <li>
                <a href="#">FAQs</a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 font-semibold text-slate-900">
              Contact Us
            </h4>

            <ul className="space-y-4 text-sm text-slate-600">
              <li>📞 +91 98765 43210</li>

              <li>✉️ info@plotfinder.com</li>

              <li>
                📍 123, Green Avenue,
                <br />
                Bangalore - 560001
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-10 border-t border-slate-100 pt-6 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} PlotFindr. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

export default Footer
