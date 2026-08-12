import { Helmet } from 'react-helmet-async';
import { seoConfig } from '../data/seo';
import { ContactSection } from '../components/sections/ContactSection';
import { FAQSection } from '../components/sections/FAQSection';

export const Contact = () => {
  const seo = seoConfig['/contact'];

  return (
    <>
      <Helmet>
        <title>{seo.title}</title>
        <meta name="description" content={seo.description} />
      </Helmet>

      <div className="pt-20 pb-8 bg-background">
        <div className="container-default text-center max-w-3xl mx-auto">
          <h1 className="heading-hero mb-6">Contact Automobile Services</h1>
          <p className="text-xl text-text-secondary leading-relaxed">
            Get in touch for appointments, estimates, or to discuss your vehicle's issues.
          </p>
        </div>
      </div>

      <ContactSection />
      
      <div className="border-t border-border-subtle">
        <FAQSection />
      </div>
    </>
  );
};
