import { Link } from 'react-router-dom';
import { Phone, MessageCircle, ArrowRight } from 'lucide-react';
import { business } from '../../data/business';

export const FinalCTA = () => {
  return (
    <section className="section-padding bg-surface-elevated border-y border-border-subtle relative overflow-hidden">
      {/* Abstract Background Element */}
      <div className="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 rounded-full bg-primary/5 blur-[100px] pointer-events-none"></div>
      
      <div className="container-default relative z-10 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-background border border-border-subtle mb-6">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
          <span className="text-xs font-semibold tracking-wider uppercase text-text-secondary">
            NEED HELP WITH YOUR CAR?
          </span>
        </div>
        
        <h2 className="heading-section mb-6">
          Let's Figure Out What's Wrong.
        </h2>
        
        <p className="text-lg md:text-xl text-text-secondary mb-10 leading-relaxed">
          Tell us what your vehicle is experiencing and we'll help you take the next step.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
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
            <span>Call Now</span>
          </a>
          <a
            href={`https://wa.me/${business.whatsapp.replace(/[^0-9]/g, '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto bg-[#25D366]/10 hover:bg-[#25D366]/20 border border-[#25D366]/20 text-white px-8 py-4 rounded-xl font-medium transition-colors flex items-center justify-center gap-2"
          >
            <MessageCircle size={18} className="text-[#25D366]" />
            <span>WhatsApp Us</span>
          </a>
        </div>
      </div>
    </section>
  );
};
