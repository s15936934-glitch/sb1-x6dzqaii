import React from 'react';
import Hero from '../components/Hero';
import TrustBadges from '../components/TrustBadges';
import PainPoints from '../components/PainPoints';
import CoachingProcess from '../components/CoachingProcess';
import Services from '../components/Services';
import Testimonials from '../components/Testimonials';
import LeadMagnet from '../components/LeadMagnet';
import FAQ from '../components/FAQ';
import BlogPreview from '../components/BlogPreview';
import About from '../components/About';
import Contact from '../components/Contact';

const HomePage: React.FC = () => {
  return (
    <>
      <Hero />
      <TrustBadges />
      <PainPoints />
      <CoachingProcess />
      <Services />
      <Testimonials />
      <LeadMagnet />
      <FAQ />
      <BlogPreview />
      <About />
      <Contact />
    </>
  );
};

export default HomePage;