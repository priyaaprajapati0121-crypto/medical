import { MapPin, Phone } from 'lucide-react';
import { PRODUCT_CATEGORIES, STORE_INFO } from '../data/storeData';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact Us', href: '#contact' },
];

export default function Footer() {
  return (
    <footer className="bg-[#162426] text-[#E6F1EF]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2.5">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="shrink-0"
              >
                <rect width="24" height="24" rx="6" fill="#0D9488" />
                <path
                  d="M10.5 6.5H13.5V10.5H17.5V13.5H13.5V17.5H10.5V13.5H6.5V10.5H10.5V6.5Z"
                  fill="#FFFFFF"
                />
              </svg>
              <span className="font-display text-base font-bold text-white">
                {STORE_INFO.name}
              </span>
            </div>

            <p className="mt-2 text-sm font-medium text-[#7FC9C0]">
              {STORE_INFO.hindiName}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#B6CCC8]">
              Neighbourhood pharmacy and general store serving Gandhi Nagar Cross
              Road, P.K. Kunte Nagar, and Dharavi, Mumbai with medicines and
              everyday family essentials.
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#B6CCC8]">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-white hover:underline hover:underline-offset-4"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">
              Store Categories
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#B6CCC8]">
              {PRODUCT_CATEGORIES.map((category) => (
                <li key={category.id}>
                  <a
                    href="#products"
                    className="transition-colors hover:text-white hover:underline hover:underline-offset-4"
                  >
                    {category.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">
              Contact &amp; Directions
            </h3>
            <div className="mt-4 space-y-3 text-sm text-[#B6CCC8]">
              <p className="leading-relaxed">{STORE_INFO.address}</p>
              <p className="tabular-nums text-[#7FC9C0]">
                {STORE_INFO.hoursLabel} · {STORE_INFO.plusCode}
              </p>
              <div className="flex flex-col gap-2 pt-1">
                <a
                  href={STORE_INFO.phoneHref}
                  className="inline-flex items-center gap-2 font-medium text-white tabular-nums hover:text-[#7FC9C0]"
                >
                  <Phone className="h-4 w-4 text-[#0D9488]" aria-hidden="true" />
                  <span>{STORE_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={STORE_INFO.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-medium text-white hover:text-[#7FC9C0]"
                >
                  <MapPin className="h-4 w-4 text-[#0D9488]" aria-hidden="true" />
                  <span>Google Maps Directions</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#293B3E] pt-6 text-xs text-[#9AB3AE] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {STORE_INFO.name}. All rights reserved.
          </p>
          <p>Dharavi, Mumbai · Maharashtra 400017</p>
        </div>
      </div>
    </footer>
  );
}
