import SiteFooter from './components/layout/SiteFooter.jsx';
import SiteHeader from './components/layout/SiteHeader.jsx';
import ContactForm from './components/sections/ContactForm.jsx';
import { ConversionFeatures, DigitalLandscape, DigitalMastery, ExpertiseSection, InquirySection, PeaceOfMind, ServicesSection } from './components/sections/ContentSections';
import FAQ from './components/sections/FAQ.jsx';
import Hero from './components/sections/Hero.jsx';
import Testimonials from './components/sections/Testimonials.jsx';

export default function App() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <DigitalMastery />
        <ServicesSection />
        <DigitalLandscape />
        <InquirySection />
        <ConversionFeatures />
        <ExpertiseSection />
        <PeaceOfMind />
        <Testimonials />
        <FAQ />
        <ContactForm />
      </main>
      <SiteFooter />
    </>
  );
}
