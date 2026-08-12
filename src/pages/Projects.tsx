import { Helmet } from 'react-helmet-async';
import { seoConfig } from '../data/seo';
import { FinalCTA } from '../components/sections/FinalCTA';
import { CaseStudies } from '../components/sections/CaseStudies';

export const Projects = () => {
  const seo = seoConfig['/projects'];

  return (
    <>
      <Helmet>
        <title>{seo.title}</title>
        <meta name="description" content={seo.description} />
      </Helmet>

      <div className="pt-20 pb-12 bg-surface border-b border-border-subtle">
        <div className="container-default text-center max-w-3xl mx-auto">
          <h1 className="heading-hero mb-6">Recent Work</h1>
          <p className="text-xl text-text-secondary leading-relaxed">
            Real vehicles, real problems, and the solutions we provided.
          </p>
        </div>
      </div>

      <section className="section-padding bg-background min-h-[40vh] flex flex-col items-center justify-center text-center">
        {/* We use the CaseStudies component here, which is currently returning null due to lack of genuine data */}
        <CaseStudies />
        
        {/* Placeholder state since CaseStudies returns null */}
        <div className="max-w-md mx-auto">
          <div className="w-16 h-16 bg-surface-elevated rounded-2xl flex items-center justify-center mx-auto mb-6 text-text-muted">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg>
          </div>
          <h2 className="font-heading font-bold text-xl text-text-main mb-2">Case Studies Coming Soon</h2>
          <p className="text-text-secondary">
            We are currently documenting some of our recent major repairs and diagnostics to share with you here.
          </p>
        </div>
      </section>

      <FinalCTA />
    </>
  );
};
