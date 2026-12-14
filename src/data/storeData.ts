export interface ProductCategory {
  id: 'medicines' | 'health-products' | 'personal-care' | 'general-products';
  indexLabel: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  examples: string[];
  whatsappQuery: string;
}

export const STORE_INFO = {
  name: 'Radha Medical & General Store',
  shortName: 'Radha Medical',
  hindiName: 'राधा मेडिकल & जनरल स्टोर',
  type: 'Pharmacy & General Store',
  phoneDisplay: '098929 83249',
  phoneHref: 'tel:+919892983249',
  whatsappBase: 'https://wa.me/919892983249',
  address:
    'GNMA, Gandhi Nagar, Cross Road, behind Kamraj Memorial English High School and Junior College, P.K. Kunte Nagar, RP Nagar, Dharavi, Mumbai, Maharashtra 400017',
  landmark: 'Behind Kamraj Memorial English High School & Junior College, Dharavi',
  plusCode: '2VR3+QX Mumbai',
  closingTime: '10:00 PM',
  hoursLabel: 'Open daily · Closes at 10:00 PM',
  rating: 4.5,
  reviewCount: 4,
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Radha+Medical+%26+General+Store+2VR3%2BQX+Mumbai+Dharavi',
  mapsPlaceUrl:
    'https://www.google.com/maps/search/?api=1&query=Radha+Medical+%26+General+Store+2VR3%2BQX+Mumbai+Dharavi',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=2VR3%2BQX%20Mumbai%20Dharavi&t=&z=16&ie=UTF8&iwloc=&output=embed',
} as const;

export const HERO_MEDIA = {
  primaryImage: '/src/assets/images/cat_medicines_1797265092985.jpg',
  primaryAlt: 'Pharmaceutical tablets, blister packs, and syrup bottles at Radha Medical & General Store',
  secondaryImage: '/src/assets/images/cat_health_products_1797265091816.jpg',
  secondaryAlt: 'Digital thermometer, first-aid supplies, and vitamin supplements available in store',
} as const;

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: 'medicines',
    indexLabel: '01 · Pharmacy Counter',
    title: 'Medicines',
    subtitle: 'Available medicines & prescriptions',
    description:
      'Prescription medications, everyday fever and pain relief, cold and cough syrups, and digestive remedies dispensed with attentive neighbourhood service.',
    image: '/src/assets/images/cat_medicines_1797265092985.jpg',
    imageAlt: 'Sealed medicine blister packs, generic cartons, and amber syrup bottles',
    examples: [
      'Prescription medicines',
      'Fever & pain relief',
      'Cold, cough & allergy care',
      'Antacids & ORS hydration',
    ],
    whatsappQuery:
      'Hello Radha Medical & General Store, I would like to check availability of a medicine.',
  },
  {
    id: 'health-products',
    indexLabel: '02 · Home Care',
    title: 'Health Products',
    subtitle: 'Healthcare essentials',
    description:
      'Essential home medical supplies including first-aid kits, sterile dressings, digital thermometers, antiseptic solutions, and daily multivitamins.',
    image: '/src/assets/images/cat_health_products_1797265091816.jpg',
    imageAlt: 'Digital thermometer, sterile gauze bandages, first-aid box, and vitamin C bottle',
    examples: [
      'First-aid & sterile bandages',
      'Digital thermometers',
      'Antiseptic liquids & ointments',
      'Vitamins & daily supplements',
    ],
    whatsappQuery:
      'Hello Radha Medical & General Store, I would like to enquire about health products.',
  },
  {
    id: 'personal-care',
    indexLabel: '03 · Daily Hygiene',
    title: 'Personal Care',
    subtitle: 'Daily care products',
    description:
      'Everyday skin, hair, and oral hygiene essentials curated for families—from gentle soaps and moisturizers to toothbrushes and hygiene lotions.',
    image: '/src/assets/images/cat_personal_care_1797265092020.jpg',
    imageAlt: 'Moisturizer bottle, botanical soap bar, bamboo toothbrush, and gentle lotion',
    examples: [
      'Soaps & gentle body washes',
      'Oral care & toothpastes',
      'Moisturizers & skin creams',
      'Hair oils & shampoos',
    ],
    whatsappQuery:
      'Hello Radha Medical & General Store, I would like to check personal care items.',
  },
  {
    id: 'general-products',
    indexLabel: '04 · Everyday Needs',
    title: 'General Products',
    subtitle: 'Everyday essentials',
    description:
      'Convenient general store staples under the same roof—nutritional health drinks, baby care essentials, cotton swabs, tissues, and household necessities.',
    image: '/src/assets/images/cat_general_products_1797265092363.jpg',
    imageAlt: 'Nutritional health drink jar, baby care lotion, cotton swabs, and household care supplies',
    examples: [
      'Nutritional health drinks',
      'Baby care & diapers',
      'Cotton swabs & tissues',
      'Daily household essentials',
    ],
    whatsappQuery:
      'Hello Radha Medical & General Store, I would like to check availability of general store products.',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    number: '01.',
    title: 'Convenient Neighbourhood Location',
    description:
      'Located right on Gandhi Nagar Cross Road, behind Kamraj Memorial English High School and Junior College in Dharavi.',
  },
  {
    number: '02.',
    title: 'Medical & General Shopping in One Place',
    description:
      'Save an extra trip by picking up prescription medicines alongside family healthcare, personal care, and household items.',
  },
  {
    number: '03.',
    title: 'Easy Direct Phone & WhatsApp Contact',
    description:
      'Call 098929 83249 or send a quick WhatsApp message to confirm medicine stock before you step out.',
  },
  {
    number: '04.',
    title: 'Simple Directions & Evening Hours',
    description:
      'Open until 10:00 PM every day with straightforward navigation via Google Plus Code 2VR3+QX Mumbai.',
  },
] as const;

export function buildWhatsAppUrl(message: string): string {
  return `${STORE_INFO.whatsappBase}?text=${encodeURIComponent(message)}`;
}
