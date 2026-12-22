/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import {
  AppointmentSection,
  type AppointmentPreset,
} from './components/AppointmentSection';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { ContactSection } from './components/ContactSection';
import { DoctorsSection } from './components/DoctorsSection';
import { FaqSection } from './components/FaqSection';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MobileStickyBar } from './components/MobileStickyBar';
import { PatientReviews } from './components/PatientReviews';
import { TreatmentsSection } from './components/TreatmentsSection';
import { TrustSection } from './components/TrustSection';
import { VideoGallerySection } from './components/VideoGallerySection';
import { useLanguage } from './i18n/LanguageContext';

export default function App() {
  const { t } = useLanguage();
  const [appointmentPreset, setAppointmentPreset] =
    useState<AppointmentPreset | null>(null);

  const handleBookWithPreset = useCallback((preset: AppointmentPreset) => {
    setAppointmentPreset({ ...preset });
    const el = document.getElementById('randevu');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0D1F35]">
      <a
        href="#ana-icerik"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-50 focus:rounded-lg focus:bg-[#104E8B] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        {t.a11y.skipToContent}
      </a>

      <Header />

      <main id="ana-icerik" className="flex-1">
        <Hero onQuickBook={handleBookWithPreset} />
        <VideoGallerySection />
        <TrustSection />
        <TreatmentsSection onBookTreatment={handleBookWithPreset} />
        <BeforeAfterSection />
        <AppointmentSection preset={appointmentPreset} />
        <AboutSection />
        <DoctorsSection onBookDoctor={handleBookWithPreset} />
        <PatientReviews />
        <FaqSection />
        <ContactSection />
      </main>

      <Footer />
      <FloatingWhatsAppButton />
      <MobileStickyBar />
    </div>
  );
}
