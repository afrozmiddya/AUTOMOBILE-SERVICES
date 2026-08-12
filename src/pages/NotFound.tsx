import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Home, ArrowRight } from 'lucide-react';

export const NotFound = () => {
  return (
    <>
      <Helmet>
        <title>Page Not Found | Automobile Services</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <section className="min-h-[80vh] flex items-center justify-center bg-background px-4 py-20">
        <div className="text-center max-w-2xl">
          <div className="font-heading font-bold text-[8rem] leading-none text-surface-elevated flex items-center justify-center relative select-none">
            <span className="absolute inset-0 flex items-center justify-center text-border-strong opacity-20 filter blur-sm">404</span>
            <span className="relative text-transparent bg-clip-text bg-gradient-to-b from-text-main to-text-muted">404</span>
          </div>
          
          <h1 className="heading-section mt-8 mb-6">Page Not Found</h1>
          
          <p className="text-lg text-text-secondary mb-10 leading-relaxed max-w-md mx-auto">
            The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/"
              className="w-full sm:w-auto bg-primary hover:bg-primary-hover text-white px-8 py-4 rounded-xl font-medium transition-colors flex items-center justify-center gap-2"
            >
              <Home size={18} />
              <span>Back to Home</span>
            </Link>
            <Link
              to="/services"
              className="w-full sm:w-auto bg-surface hover:bg-surface-elevated border border-border-subtle hover:border-border-strong text-text-main px-8 py-4 rounded-xl font-medium transition-colors flex items-center justify-center gap-2 group"
            >
              <span>Our Services</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
