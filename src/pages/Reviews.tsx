import { Helmet } from 'react-helmet-async';
import { seoConfig } from '../data/seo';
import { FinalCTA } from '../components/sections/FinalCTA';
import { ReviewsSection } from '../components/sections/ReviewsSection';
import { reviews } from '../data/reviews';

export const Reviews = () => {
  const seo = seoConfig['/reviews'];

  return (
    <>
      <Helmet>
        <title>{seo.title}</title>
        <meta name="description" content={seo.description} />
      </Helmet>

      <div className="pt-20 pb-12 bg-surface border-b border-border-subtle">
        <div className="container-default text-center max-w-3xl mx-auto">
          <h1 className="heading-hero mb-6">Customer Reviews</h1>
          <p className="text-xl text-text-secondary leading-relaxed">
            See what car owners in Kolkata have to say about our automobile services and repairs.
          </p>
        </div>
      </div>

      <div className="py-12 bg-background min-h-[40vh]">
        {/* We use the ReviewsSection component here */}
        <ReviewsSection />
        
        {/* Placeholder if reviews array is empty (which it is currently) */}
        {reviews.length === 0 && (
          <div className="container-default text-center py-20 max-w-md mx-auto">
            <div className="w-16 h-16 bg-surface-elevated rounded-2xl flex items-center justify-center mx-auto mb-6 text-text-muted">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
            </div>
            <h2 className="font-heading font-bold text-xl text-text-main mb-2">Reviews Section</h2>
            <p className="text-text-secondary">
              [VERIFY BUSINESS DATA] - Waiting for connection to Google Business Profile or verified customer testimonials.
            </p>
          </div>
        )}
      </div>

      <FinalCTA />
    </>
  );
};
