import { ExternalLink, Star } from 'lucide-react';
import { STORE_INFO } from '../data/storeData';

export default function ReviewsSection() {
  return (
    <section id="reviews" className="border-b border-[#DCECE9] bg-[#F0F9F8] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 rounded-xl border border-[#DCECE9] bg-white p-6 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#0D9488]">Google Reviews</p>
            <div className="mt-3 flex items-baseline gap-3">
              <span className="font-display text-5xl font-bold tracking-tight text-[#263238] tabular-nums">
                {STORE_INFO.rating.toFixed(1)}
              </span>
              <span className="text-sm font-medium text-[#526066] tabular-nums">
                out of 5.0
              </span>
            </div>

            <div
              className="mt-3 flex items-center gap-1"
              aria-label="Rated 4.5 out of 5 stars on Google"
            >
              {[1, 2, 3, 4].map((starIndex) => (
                <Star
                  key={starIndex}
                  className="h-5 w-5 fill-[#0D9488] text-[#0D9488]"
                  aria-hidden="true"
                />
              ))}
              <div className="relative h-5 w-5" aria-hidden="true">
                <Star className="h-5 w-5 text-[#CBDAD7]" />
                <div className="absolute inset-0 w-1/2 overflow-hidden">
                  <Star className="h-5 w-5 fill-[#0D9488] text-[#0D9488]" />
                </div>
              </div>
            </div>

            <h2 className="font-display mt-4 text-xl font-bold text-[#263238]">
              Customer Google Rating
            </h2>
            <p className="mt-1.5 text-sm text-[#455A64] tabular-nums">
              Based on {STORE_INFO.reviewCount} verified reviews on Google Maps.
            </p>
          </div>

          <div className="border-t border-[#DCECE9] pt-8 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
            <h3 className="font-display text-lg font-semibold text-[#263238]">
              Verified Local Feedback on Google Maps
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#455A64]">
              Customer ratings and individual review notes for{' '}
              <span className="font-medium text-[#263238]">{STORE_INFO.name}</span>{' '}
              are published directly on our Google Maps listing. View existing
              feedback from Dharavi neighbours or share your own visit experience.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={STORE_INFO.mapsPlaceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0D9488] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#0F766E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D9488]"
              >
                <span>View Reviews on Google</span>
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href={STORE_INFO.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#DCECE9] bg-[#F8FCFB] px-5 py-2.5 text-sm font-semibold text-[#263238] whitespace-nowrap transition-colors duration-150 hover:border-[#0D9488] hover:text-[#0F766E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D9488]"
              >
                <span>Open Store Listing</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
