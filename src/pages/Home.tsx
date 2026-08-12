import { Helmet } from 'react-helmet-async';
import { Hero } from '../components/sections/Hero';
import { TrustBar } from '../components/sections/TrustBar';
import { ServicesSummary } from '../components/sections/ServicesSummary';
import { WhyChooseUs } from '../components/sections/WhyChooseUs';
import { WorkProcess } from '../components/sections/WorkProcess';
import { WorkshopGallery } from '../components/sections/WorkshopGallery';
import { ServiceCategories } from '../components/sections/ServiceCategories';
import { CaseStudies } from '../components/sections/CaseStudies';
import { ReviewsSection } from '../components/sections/ReviewsSection';
import { FAQSection } from '../components/sections/FAQSection';
import { FinalCTA } from '../components/sections/FinalCTA';
import { ContactSection } from '../components/sections/ContactSection';
import { seoConfig } from '../data/seo';

export const Home = () => {
  const seo = seoConfig['/'];

  return (
    <>
      <Helmet>
        <title>{seo.title}</title>
        <meta name="description" content={seo.description} />
      </Helmet>
      
      <div className="flex flex-col w-full">
        <Hero />
        <TrustBar />
        <ServicesSummary />
        <WhyChooseUs />
        <WorkProcess />
        <WorkshopGallery />
        <ServiceCategories />
        <CaseStudies />
        <ReviewsSection />
        <FAQSection />
        <FinalCTA />
        <ContactSection />
      </div>
    </>
  );
};
