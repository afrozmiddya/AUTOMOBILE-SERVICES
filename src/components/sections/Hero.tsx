import { Link } from 'react-router-dom';
import { Phone, ArrowRight } from 'lucide-react';
import { business } from '../../data/business';

export const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-background">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero/automobile-services-hero-workshop.webp"
          alt="Professional Automobile Workshop in Kolkata"
          className="w-full h-full object-cover object-center opacity-40"
          // Placeholder inline style since real image might not exist yet
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&q=80';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
      </div>

      {/* Content */}
      <div className="container-default relative z-10 w-full py-12 md:py-20">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface border border-border-subtle mb-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            <span className="text-xs font-semibold tracking-wider uppercase text-text-secondary">
              TRUSTED AUTOMOBILE SERVICE IN KOLKATA
            </span>
          </div>
          
          <h1 className="heading-hero mb-6 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Professional Car Service & Repair You Can <span className="text-primary">Trust</span>
          </h1>
          
          <p className="text-lg md:text-xl text-text-secondary mb-8 leading-relaxed max-w-2xl animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            From routine servicing to diagnostics and repairs, Automobile Services helps car owners keep their vehicles running reliably with careful inspection, clear communication and practical service.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 mb-6 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <Link
              to="/contact"
              className="w-full sm:w-auto bg-primary hover:bg-primary-hover text-white px-8 py-4 rounded-xl font-medium transition-colors flex items-center justify-center gap-2 group"
            >
              <span>Get a Free Estimate</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href={`tel:${business.phone}`}
              className="w-full sm:w-auto bg-surface hover:bg-surface-elevated border border-border-subtle hover:border-border-strong text-text-main px-8 py-4 rounded-xl font-medium transition-colors flex items-center justify-center gap-2"
            >
              <Phone size={18} className="text-text-secondary" />
              <span>Call the Workshop</span>
            </a>
          </div>
          
          <p className="text-sm text-text-muted animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
            Tell us what's wrong with your car. We'll help you understand the next step.
          </p>
        </div>
      </div>
    </section>
  );
};
