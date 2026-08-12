import { Helmet } from 'react-helmet-async';
import { seoConfig } from '../data/seo';
import { business } from '../data/business';

export const Terms = () => {
  const seo = seoConfig['/terms'];

  return (
    <>
      <Helmet>
        <title>{seo.title}</title>
        <meta name="description" content={seo.description} />
      </Helmet>

      <div className="pt-20 pb-12 bg-surface border-b border-border-subtle">
        <div className="container-default text-center max-w-3xl mx-auto">
          <h1 className="heading-hero mb-6">Terms & Conditions</h1>
          <p className="text-xl text-text-secondary leading-relaxed">
            Please read these terms carefully before using our services.
          </p>
        </div>
      </div>

      <section className="section-padding bg-background">
        <div className="container-default max-w-3xl prose prose-invert">
          <p className="text-text-secondary mb-8">
            Last updated: {new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
          
          <h2 className="text-2xl font-bold text-text-main mt-12 mb-6">1. Estimates and Quotations</h2>
          <p className="text-text-secondary mb-6 leading-relaxed">
            All estimates provided by {business.businessName} are valid for 7 days from the date of issue. An estimate is an approximation of the cost based on the initial inspection. If additional work or parts are required once the repair begins, we will contact you for authorization before proceeding.
          </p>

          <h2 className="text-2xl font-bold text-text-main mt-12 mb-6">2. Authorization of Work</h2>
          <p className="text-text-secondary mb-6 leading-relaxed">
            No repair work will commence without explicit authorization (verbal, written, or digital) from the customer or their designated representative.
          </p>

          <h2 className="text-2xl font-bold text-text-main mt-12 mb-6">3. Payment Terms</h2>
          <p className="text-text-secondary mb-6 leading-relaxed">
            Payment in full is required upon completion of the work and before the vehicle is released, unless a prior credit arrangement has been established in writing. We accept cash, major credit/debit cards, and UPI payments.
          </p>

          <h2 className="text-2xl font-bold text-text-main mt-12 mb-6">4. Storage Fees</h2>
          <p className="text-text-secondary mb-6 leading-relaxed">
            Vehicles left at our premises for more than 48 hours after you have been notified of completion may be subject to a daily storage fee, unless alternative arrangements have been agreed upon in writing.
          </p>

          <h2 className="text-2xl font-bold text-text-main mt-12 mb-6">5. Parts and Warranty</h2>
          <p className="text-text-secondary mb-6 leading-relaxed">
            Parts supplied by {business.businessName} are covered by the manufacturer's warranty. We do not warranty customer-supplied parts. Our workmanship is guaranteed for a period of 90 days or 5,000 kilometres, whichever comes first, unless otherwise stated.
          </p>

          <h2 className="text-2xl font-bold text-text-main mt-12 mb-6">6. Liability</h2>
          <p className="text-text-secondary mb-6 leading-relaxed">
            While we take the utmost care with your vehicle, {business.businessName} is not responsible for loss or damage to the vehicle or articles left in the vehicle in case of fire, theft, or any other cause beyond our control. Please remove all valuables before leaving your vehicle with us.
          </p>

          <div className="mt-16 p-6 bg-surface-elevated rounded-2xl border border-border-subtle">
            <h3 className="font-bold text-text-main mb-2">Questions?</h3>
            <p className="text-text-secondary">
              If you have any questions about these Terms & Conditions, please contact us at <a href={`mailto:${business.email}`} className="text-primary hover:underline">{business.email}</a>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};
