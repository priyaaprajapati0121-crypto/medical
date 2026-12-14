import { MessageCircle, Package, Search } from 'lucide-react';
import { useState } from 'react';
import {
  buildWhatsAppUrl,
  PRODUCT_CATEGORIES,
  type ProductCategory,
} from '../data/storeData';

type FilterValue = 'all' | ProductCategory['id'];

const FILTER_OPTIONS: { id: FilterValue; label: string }[] = [
  { id: 'all', label: 'All Categories' },
  { id: 'medicines', label: 'Medicines' },
  { id: 'health-products', label: 'Health Products' },
  { id: 'personal-care', label: 'Personal Care' },
  { id: 'general-products', label: 'General Products' },
];

interface ProductsSectionProps {
  onSelectCategoryForEnquiry: (categoryTitle: string) => void;
}

export default function ProductsSection({
  onSelectCategoryForEnquiry,
}: ProductsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterValue>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredCategories = PRODUCT_CATEGORIES.filter((category) => {
    const matchesTab = activeFilter === 'all' || category.id === activeFilter;
    if (!matchesTab) return false;
    if (!normalizedQuery) return true;

    const haystack = [
      category.title,
      category.subtitle,
      category.description,
      ...category.examples,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section id="products" className="border-b border-[#DCECE9] bg-[#F8FCFB] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#0D9488]">Our Products</p>
            <h2
              className="font-display mt-2 text-2xl font-bold tracking-tight text-[#263238] sm:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              Medicines &amp; Daily Essentials
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#455A64]">
              Browse our primary store sections below. Call or message us directly to
              confirm specific brand stock or prescription availability.
            </p>
          </div>

          <div className="w-full lg:w-72">
            <label htmlFor="product-search" className="sr-only">
              Search product categories or items
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#526066]"
                aria-hidden="true"
              />
              <input
                id="product-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter medicines, vitamins, care..."
                className="min-h-[44px] w-full rounded-lg border border-[#DCECE9] bg-white pr-4 pl-10 text-sm text-[#263238] placeholder:text-[#78909C] focus:border-[#0D9488] focus:outline-none"
              />
            </div>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Filter product categories"
          className="mt-8 flex flex-wrap items-center gap-1.5 rounded-lg border border-[#DCECE9] bg-white p-1.5 sm:inline-flex"
        >
          {FILTER_OPTIONS.map((option) => {
            const isActive = activeFilter === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(option.id)}
                className={`min-h-[40px] rounded-md px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D9488] ${
                  isActive
                    ? 'bg-[#0D9488] text-white'
                    : 'text-[#455A64] hover:bg-[#F0F9F8] hover:text-[#263238]'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        {filteredCategories.length === 0 ? (
          <div className="mt-10 rounded-xl border border-[#DCECE9] bg-white p-10 text-center">
            <p className="font-display text-base font-semibold text-[#263238]">
              No matching category for &ldquo;{searchQuery}&rdquo;
            </p>
            <p className="mt-2 text-sm text-[#455A64]">
              We carry many everyday medicines and general store items not listed here.
              Ask the store directly via WhatsApp or clear your filter.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveFilter('all');
                }}
                className="min-h-[44px] rounded-lg border border-[#DCECE9] bg-white px-5 py-2 text-sm font-semibold text-[#263238] hover:border-[#0D9488]"
              >
                Reset Filter
              </button>
              <a
                href={buildWhatsAppUrl(
                  `Hello Radha Medical & General Store, do you have "${searchQuery}" available?`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0D9488] px-5 py-2 text-sm font-semibold text-white hover:bg-[#0F766E]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Ask on WhatsApp</span>
              </a>
            </div>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filteredCategories.map((category) => (
              <article
                key={category.id}
                className="flex flex-col overflow-hidden rounded-xl border border-[#DCECE9] bg-white transition-transform duration-150 hover:-translate-y-0.5"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#E6F4F1]">
                  {!failedImages[category.id] ? (
                    <img
                      src={category.image}
                      alt={category.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => handleImageError(category.id)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center text-[#0F766E]">
                      <Package className="h-8 w-8" aria-hidden="true" />
                      <span className="text-sm font-semibold">{category.title}</span>
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-medium text-[#526066]">
                    {category.indexLabel}
                  </p>
                  <h3 className="font-display mt-1.5 text-lg font-semibold text-[#263238]">
                    {category.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#455A64]">
                    {category.description}
                  </p>

                  <ul className="mt-4 space-y-1.5 border-t border-[#EDF5F4] pt-4 text-xs text-[#455A64]">
                    {category.examples.map((example) => (
                      <li key={example} className="flex items-center gap-2">
                        <span aria-hidden="true" className="text-[#0D9488]">
                          ·
                        </span>
                        <span>{example}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-5 flex flex-col gap-2">
                    <a
                      href={buildWhatsAppUrl(category.whatsappQuery)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg bg-[#0D9488] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#0F766E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D9488]"
                    >
                      <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Check Availability</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => onSelectCategoryForEnquiry(category.title)}
                      className="min-h-[40px] w-full rounded-lg border border-[#DCECE9] bg-[#F8FCFB] px-4 py-2 text-xs font-semibold text-[#263238] whitespace-nowrap transition-colors duration-150 hover:border-[#0D9488] hover:text-[#0F766E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D9488]"
                    >
                      Add to Enquiry Form
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        <p className="mt-8 text-xs leading-relaxed text-[#526066]">
          Note: Product categories shown above are representative store sections.
          Actual stock, pricing, and prescription requirements should be confirmed
          directly with Radha Medical &amp; General Store.
        </p>
      </div>
    </section>
  );
}
