import { MapPin, Phone, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { HERO_MEDIA, STORE_INFO } from '../data/storeData';

export default function HeroSection() {
  const [primaryImgError, setPrimaryImgError] = useState(false);
  const [secondaryImgError, setSecondaryImgError] = useState(false);

  return (
    <section id="home" className="border-b border-[#DCECE9] bg-[#F0F9F8]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-medium text-[#0F766E]">
              <span>{STORE_INFO.hindiName}</span>
              <span aria-hidden="true" className="mx-2 text-[#7CA7A1]">
                ·
              </span>
              <span>Dharavi, Mumbai</span>
            </p>

            <h1
              className="font-display mt-4 max-w-xl font-bold tracking-tight text-[#263238]"
              style={{
                fontSize: 'clamp(2.25rem, 4vw, 3.5rem)',
                lineHeight: 1.12,
                textWrap: 'balance',
              }}
            >
              Your Trusted Medical &amp; General Store
            </h1>

            <p className="mt-5 max-w-lg text-base leading-relaxed text-[#455A64] sm:text-lg">
              Your neighbourhood destination for medicines and everyday healthcare
              essentials. Conveniently located behind Kamraj Memorial English High
              School and Junior College.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={STORE_INFO.phoneHref}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#0D9488] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#0F766E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D9488]"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Call Now</span>
              </a>

              <a
                href={STORE_INFO.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#BBD8D4] bg-white px-6 py-3 text-sm font-semibold text-[#263238] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#0D9488] hover:text-[#0F766E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D9488]"
              >
                <MapPin className="h-4 w-4 shrink-0 text-[#0D9488]" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#526066] tabular-nums">
              <span>{STORE_INFO.phoneDisplay}</span>
              <span aria-hidden="true">·</span>
              <span>{STORE_INFO.hoursLabel}</span>
              <span aria-hidden="true">·</span>
              <span>Plus Code: {STORE_INFO.plusCode}</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="flex h-full flex-col justify-between gap-4 rounded-xl border border-[#DCECE9] bg-white p-4">
              <div className="grid flex-1 gap-4 sm:grid-cols-12">
                <div className="relative overflow-hidden rounded-lg bg-[#E6F4F1] sm:col-span-7 aspect-[4/3] sm:aspect-auto sm:min-h-[260px]">
                  {!primaryImgError ? (
                    <img
                      src={HERO_MEDIA.primaryImage}
                      alt={HERO_MEDIA.primaryAlt}
                      referrerPolicy="no-referrer"
                      onError={() => setPrimaryImgError(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center text-[#0F766E]">
                      <ShieldCheck className="h-10 w-10" aria-hidden="true" />
                      <span className="text-sm font-semibold">Medicines &amp; Pharmacy</span>
                    </div>
                  )}
                </div>

                <div className="flex flex-col gap-4 sm:col-span-5">
                  <div className="relative flex-1 overflow-hidden rounded-lg bg-[#E6F4F1] aspect-[4/3] sm:aspect-auto">
                    {!secondaryImgError ? (
                      <img
                        src={HERO_MEDIA.secondaryImage}
                        alt={HERO_MEDIA.secondaryAlt}
                        referrerPolicy="no-referrer"
                        onError={() => setSecondaryImgError(true)}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center text-[#0F766E]">
                        <ShieldCheck className="h-8 w-8" aria-hidden="true" />
                        <span className="text-xs font-semibold">Healthcare Essentials</span>
                      </div>
                    )}
                  </div>

                  <div className="rounded-lg border border-[#E3EFED] bg-[#F8FCFB] p-4">
                    <p className="text-xs font-medium text-[#526066]">
                      Pharmacy &amp; General Store
                    </p>
                    <p className="mt-1 font-display text-sm font-semibold text-[#263238]">
                      {STORE_INFO.name}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#526066]">
                      {STORE_INFO.landmark}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-[#DCECE9] bg-white">
        <div className="mx-auto grid max-w-6xl grid-cols-1 divide-y divide-[#DCECE9] px-4 sm:grid-cols-2 sm:divide-y-0 sm:divide-x sm:px-6 lg:grid-cols-4 lg:px-8">
          <div className="py-5 sm:pr-6">
            <p className="text-xs font-medium text-[#526066]">Store Hours</p>
            <p className="mt-1 font-display text-base font-semibold text-[#263238] tabular-nums">
              Closes {STORE_INFO.closingTime}
            </p>
          </div>

          <div className="py-5 sm:px-6">
            <p className="text-xs font-medium text-[#526066]">Direct Phone</p>
            <a
              href={STORE_INFO.phoneHref}
              className="mt-1 inline-block font-display text-base font-semibold text-[#0F766E] tabular-nums hover:underline"
            >
              {STORE_INFO.phoneDisplay}
            </a>
          </div>

          <div className="py-5 sm:pr-6 lg:px-6">
            <p className="text-xs font-medium text-[#526066]">Google Rating</p>
            <p className="mt-1 font-display text-base font-semibold text-[#263238] tabular-nums">
              {STORE_INFO.rating} ★ ({STORE_INFO.reviewCount} reviews)
            </p>
          </div>

          <div className="py-5 sm:pl-6">
            <p className="text-xs font-medium text-[#526066]">Google Plus Code</p>
            <p className="mt-1 font-display text-base font-semibold text-[#263238] tabular-nums">
              {STORE_INFO.plusCode}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
