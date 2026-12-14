import { STORE_INFO, WHY_CHOOSE_ITEMS } from '../data/storeData';

export default function AboutSection() {
  return (
    <section id="about" className="border-b border-[#DCECE9] bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#0D9488]">
              About Our Store · {STORE_INFO.hindiName}
            </p>
            <h2
              className="font-display mt-3 text-2xl font-bold tracking-tight text-[#263238] sm:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              Serving Dharavi with Reliable Medicines &amp; Daily Care
            </h2>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-[#455A64]">
              <p>
                Radha Medical &amp; General Store is a local neighbourhood pharmacy
                and general store situated on Gandhi Nagar Cross Road, behind Kamraj
                Memorial English High School and Junior College in Dharavi, Mumbai.
              </p>
              <p>
                Built around everyday community convenience, the store brings
                together essential medicines, first-aid supplies, personal care
                items, and household general products under one roof—with friendly,
                straightforward service until 10:00 PM.
              </p>
            </div>

            <div className="mt-8 border-t border-[#DCECE9] pt-6">
              <dl className="grid grid-cols-2 gap-6">
                <div>
                  <dt className="text-xs font-medium text-[#526066]">Store Type</dt>
                  <dd className="mt-1 font-display text-sm font-semibold text-[#263238]">
                    Pharmacy &amp; General Store
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-[#526066]">Neighbourhood</dt>
                  <dd className="mt-1 font-display text-sm font-semibold text-[#263238]">
                    P.K. Kunte Nagar, Dharavi
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="flex items-baseline justify-between border-b border-[#DCECE9] pb-4">
              <h3 className="font-display text-lg font-semibold text-[#263238]">
                Why Neighbourhood Families Choose Us
              </h3>
              <span className="text-xs font-medium text-[#526066]">4 Key Benefits</span>
            </div>

            <div className="divide-y divide-[#DCECE9]">
              {WHY_CHOOSE_ITEMS.map((item) => (
                <div
                  key={item.number}
                  className="grid gap-2 py-6 sm:grid-cols-12 sm:gap-6"
                >
                  <div className="sm:col-span-2">
                    <span className="font-display text-lg font-bold text-[#0D9488] tabular-nums">
                      {item.number}
                    </span>
                  </div>
                  <div className="sm:col-span-10">
                    <h4 className="font-display text-base font-semibold text-[#263238]">
                      {item.title}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#455A64]">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
