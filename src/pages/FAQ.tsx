import { Helmet } from 'react-helmet-async';
import { seoConfig } from '../data/seo';
import { FAQSection } from '../components/sections/FAQSection';
import { ContactSection } from '../components/sections/ContactSection';

export const FAQ = () => {
  const seo = seoConfig['/faq'];

  return (
    <>
      <Helmet>
        <title>{seo.title}</title>
        <meta name="description" content={seo.description} />
      </Helmet>

      <div className="pt-20 pb-8 bg-background">
        <div className="container-default text-center max-w-3xl mx-auto">
          <h1 className="heading-hero mb-6">Frequently Asked Questions</h1>
          <p className="text-xl text-text-secondary leading-relaxed">
            Find answers to common questions about our automobile services, pricing, and appointments.
          </p>
        </div>
      </div>

      <FAQSection />
      
      {/* Contact Section serves as the CTA here since they might still have questions */}
      <ContactSection />
    </>
  );
};
