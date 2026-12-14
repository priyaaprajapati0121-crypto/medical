/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import AboutSection from './components/AboutSection';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import LocationContactSection from './components/LocationContactSection';
import Navbar from './components/Navbar';
import ProductsSection from './components/ProductsSection';
import ReviewsSection from './components/ReviewsSection';

export default function App() {
  const [selectedEnquiryCategory, setSelectedEnquiryCategory] = useState('Medicines');

  const handleSelectCategoryForEnquiry = (categoryTitle: string) => {
    setSelectedEnquiryCategory(categoryTitle);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FCFB] text-[#263238]">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ProductsSection
          onSelectCategoryForEnquiry={handleSelectCategoryForEnquiry}
        />
        <ReviewsSection />
        <LocationContactSection selectedCategory={selectedEnquiryCategory} />
      </main>
      <Footer />
    </div>
  );
}
