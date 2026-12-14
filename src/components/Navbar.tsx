import { Menu, Phone, X } from 'lucide-react';
import { useState } from 'react';
import { STORE_INFO } from '../data/storeData';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#DCECE9] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          className="font-display flex items-center gap-2.5 text-base font-bold tracking-tight text-[#263238] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D9488] sm:text-lg"
        >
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
          <span className="max-w-[220px] truncate sm:max-w-none">
            Radha Medical &amp; General Store
          </span>
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-6 text-sm font-medium text-[#455A64] md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-[#0D9488] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D9488]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href={STORE_INFO.phoneHref}
            className="hidden items-center gap-2 rounded-lg bg-[#0D9488] px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#0F766E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D9488] md:inline-flex"
          >
            <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Call Now</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#DCECE9] text-[#263238] transition-colors hover:bg-[#F0F9F8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D9488] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#DCECE9] bg-white px-4 py-4 md:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[#263238] transition-colors hover:bg-[#F0F9F8] hover:text-[#0D9488]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={STORE_INFO.phoneHref}
              onClick={() => setMobileOpen(false)}
              className="mt-2 flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#0D9488] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0F766E]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call Now · {STORE_INFO.phoneDisplay}</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
