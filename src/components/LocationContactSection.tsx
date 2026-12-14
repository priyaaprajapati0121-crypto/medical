import { Check, Clock, Copy, MapPin, MessageCircle, Phone } from 'lucide-react';
import { type FormEvent, useEffect, useState } from 'react';
import { buildWhatsAppUrl, STORE_INFO } from '../data/storeData';

interface LocationContactSectionProps {
  selectedCategory: string;
}

export default function LocationContactSection({
  selectedCategory,
}: LocationContactSectionProps) {
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [category, setCategory] = useState(selectedCategory || 'Medicines');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedMessageUrl, setSubmittedMessageUrl] = useState('');

  useEffect(() => {
    if (selectedCategory) {
      setCategory(selectedCategory);
      setSubmittedMessageUrl('');
    }
  }, [selectedCategory]);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(STORE_INFO.address);
      setCopiedAddress(true);
      setTimeout(() => setCopiedAddress(false), 2500);
    } catch {
      setCopiedAddress(false);
    }
  };

  const handleEnquirySubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError('');

    const trimmedName = customerName.trim();
    const trimmedPhone = customerPhone.replace(/\s+/g, '');
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setFormError('Please enter your name so the store knows who is enquiring.');
      return;
    }

    if (trimmedPhone && !/^[+]?[0-9]{10,13}$/.test(trimmedPhone)) {
      setFormError('Please enter a valid 10-digit phone number or leave it blank.');
      return;
    }

    if (!trimmedMessage) {
      setFormError('Please enter the medicine or product details you want to check.');
      return;
    }

    const composed = [
      `Hello Radha Medical & General Store,`,
      `Name: ${trimmedName}`,
      trimmedPhone ? `Phone: ${trimmedPhone}` : null,
      `Category: ${category}`,
      `Enquiry: ${trimmedMessage}`,
    ]
      .filter(Boolean)
      .join('\n');

    const waUrl = buildWhatsAppUrl(composed);
    setSubmittedMessageUrl(waUrl);
  };

  return (
    <section id="contact" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#0D9488]">
            Store Location &amp; Contact
          </p>
          <h2
            className="font-display mt-2 text-2xl font-bold tracking-tight text-[#263238] sm:text-3xl"
            style={{ textWrap: 'balance' }}
          >
            Visit Radha Medical &amp; General Store
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#455A64]">
            Stop by our store in Dharavi or reach out by phone or WhatsApp to
            confirm medicine and product availability before visiting.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Location & Map Column */}
          <div className="flex flex-col justify-between overflow-hidden rounded-xl border border-[#DCECE9] bg-[#F8FCFB] lg:col-span-6">
            <div className="aspect-[16/10] w-full border-b border-[#DCECE9] bg-[#E6F4F1]">
              <iframe
                title="Google Map location for Radha Medical & General Store, Dharavi, Mumbai"
                src={STORE_INFO.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
              />
            </div>

            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <p className="text-xs font-medium text-[#0F766E]">
                    Dharavi, Mumbai · Plus Code {STORE_INFO.plusCode}
                  </p>
                </div>

                <h3 className="font-display mt-2 text-lg font-semibold text-[#263238]">
                  Store Address
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#455A64]">
                  {STORE_INFO.address}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#DCECE9] pt-5">
                <a
                  href={STORE_INFO.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0D9488] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#0F766E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D9488]"
                >
                  <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Get Directions</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#DCECE9] bg-white px-4 py-2.5 text-sm font-semibold text-[#263238] whitespace-nowrap transition-colors duration-150 hover:border-[#0D9488] hover:text-[#0F766E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D9488]"
                >
                  {copiedAddress ? (
                    <>
                      <Check className="h-4 w-4 text-[#0D9488]" aria-hidden="true" />
                      <span>Address Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-[#526066]" aria-hidden="true" />
                      <span>Copy Address</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Contact & WhatsApp Enquiry Column */}
          <div className="flex flex-col gap-6 lg:col-span-6">
            <div className="grid gap-4 rounded-xl border border-[#DCECE9] bg-[#F8FCFB] p-6 sm:grid-cols-2">
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-[#526066]">
                  <Phone className="h-3.5 w-3.5 text-[#0D9488]" aria-hidden="true" />
                  <span>Phone Number</span>
                </div>
                <a
                  href={STORE_INFO.phoneHref}
                  className="font-display mt-1.5 block text-lg font-bold text-[#263238] tabular-nums hover:text-[#0D9488]"
                >
                  {STORE_INFO.phoneDisplay}
                </a>
                <a
                  href={STORE_INFO.phoneHref}
                  className="mt-3 inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#0D9488] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#0F766E]"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Call Store Now</span>
                </a>
              </div>

              <div className="border-t border-[#DCECE9] pt-4 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-6">
                <div className="flex items-center gap-2 text-xs font-medium text-[#526066]">
                  <Clock className="h-3.5 w-3.5 text-[#0D9488]" aria-hidden="true" />
                  <span>Opening &amp; Closing Hours</span>
                </div>
                <p className="font-display mt-1.5 text-lg font-bold text-[#263238] tabular-nums">
                  Closes at {STORE_INFO.closingTime}
                </p>
                <a
                  href={buildWhatsAppUrl(
                    'Hello Radha Medical & General Store, I have a product enquiry.',
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#BBD8D4] bg-white px-4 py-2 text-xs font-semibold text-[#0F766E] whitespace-nowrap transition-colors hover:border-[#0D9488] hover:bg-[#F0F9F8]"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>WhatsApp Chat</span>
                </a>
              </div>
            </div>

            <form
              onSubmit={handleEnquirySubmit}
              noValidate
              className="flex-1 rounded-xl border border-[#DCECE9] bg-white p-6"
            >
              <h3 className="font-display text-lg font-semibold text-[#263238]">
                Quick Product Availability Enquiry
              </h3>
              <p className="mt-1 text-sm text-[#455A64]">
                Prepare a direct WhatsApp message to ask about a medicine or
                everyday item.
              </p>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="enquiry-name"
                    className="block text-xs font-medium text-[#263238]"
                  >
                    Your Name *
                  </label>
                  <input
                    id="enquiry-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => {
                      setCustomerName(e.target.value);
                      setSubmittedMessageUrl('');
                    }}
                    placeholder="e.g. Rajesh Sharma"
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#DCECE9] bg-white px-3.5 text-sm text-[#263238] placeholder:text-[#78909C] focus:border-[#0D9488] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="enquiry-phone"
                    className="block text-xs font-medium text-[#263238]"
                  >
                    Phone Number (Optional)
                  </label>
                  <input
                    id="enquiry-phone"
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => {
                      setCustomerPhone(e.target.value);
                      setSubmittedMessageUrl('');
                    }}
                    placeholder="e.g. 98929 83249"
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#DCECE9] bg-white px-3.5 text-sm text-[#263238] tabular-nums placeholder:text-[#78909C] focus:border-[#0D9488] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="enquiry-category"
                  className="block text-xs font-medium text-[#263238]"
                >
                  Product Category
                </label>
                <select
                  id="enquiry-category"
                  value={category}
                  onChange={(e) => {
                    setCategory(e.target.value);
                    setSubmittedMessageUrl('');
                  }}
                  className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#DCECE9] bg-white px-3.5 text-sm text-[#263238] focus:border-[#0D9488] focus:outline-none"
                >
                  <option value="Medicines">Medicines</option>
                  <option value="Health Products">Health Products</option>
                  <option value="Personal Care">Personal Care</option>
                  <option value="General Products">General Products</option>
                </select>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="enquiry-message"
                  className="block text-xs font-medium text-[#263238]"
                >
                  Medicine or Item Name *
                </label>
                <textarea
                  id="enquiry-message"
                  rows={3}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    setSubmittedMessageUrl('');
                  }}
                  placeholder="Write the medicine, strength, or item you want to ask about..."
                  className="mt-1.5 w-full rounded-lg border border-[#DCECE9] bg-white p-3.5 text-sm text-[#263238] placeholder:text-[#78909C] focus:border-[#0D9488] focus:outline-none"
                />
              </div>

              {formError && (
                <p role="alert" className="mt-3 text-xs font-medium text-[#B91C1C]">
                  {formError}
                </p>
              )}

              {submittedMessageUrl ? (
                <div className="mt-4 rounded-lg border border-[#BBD8D4] bg-[#F0F9F8] p-4">
                  <p className="text-xs font-semibold text-[#0F766E]">
                    Enquiry ready — continue to WhatsApp to send directly to the store:
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    <a
                      href={submittedMessageUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#0D9488] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap hover:bg-[#0F766E]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Open WhatsApp with Message</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedMessageUrl('');
                        setMessage('');
                      }}
                      className="min-h-[42px] rounded-lg border border-[#DCECE9] bg-white px-4 py-2 text-xs font-semibold text-[#263238] hover:border-[#0D9488]"
                    >
                      Edit Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  type="submit"
                  className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#0D9488] px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#0F766E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D9488]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Prepare WhatsApp Enquiry</span>
                </button>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
