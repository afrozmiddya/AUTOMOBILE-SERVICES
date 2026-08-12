import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { business } from '../../data/business';
import { ContactForm } from '../forms/ContactForm';

export const ContactSection = () => {
  return (
    <section className="section-padding bg-background relative" id="contact">
      <div className="container-default">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          
          {/* Left Column - Contact Info */}
          <div className="flex flex-col gap-10">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface border border-border-subtle mb-6">
                <span className="text-xs font-semibold tracking-wider uppercase text-text-secondary">
                  GET IN TOUCH
                </span>
              </div>
              <h2 className="heading-section mb-6">We're Here to Help.</h2>
              <p className="text-lg text-text-secondary leading-relaxed">
                Whether your vehicle needs routine maintenance, diagnosis or repair, get in touch with Automobile Services.
              </p>
            </div>

            <div className="flex flex-col gap-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-surface-elevated border border-border-subtle flex items-center justify-center shrink-0">
                  <Phone size={24} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-text-main mb-1">Call Us</h3>
                  <a href={`tel:${business.phone}`} className="text-text-secondary hover:text-primary transition-colors">
                    {business.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-surface-elevated border border-border-subtle flex items-center justify-center shrink-0">
                  <Mail size={24} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-text-main mb-1">Email Us</h3>
                  <a href={`mailto:${business.email}`} className="text-text-secondary hover:text-primary transition-colors">
                    {business.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-surface-elevated border border-border-subtle flex items-center justify-center shrink-0">
                  <MapPin size={24} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-text-main mb-1">Location</h3>
                  <p className="text-text-secondary">
                    {business.address}<br />
                    {business.city}, {business.state} {business.postalCode}
                  </p>
                  <a 
                    href={business.googleMapsUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-block mt-2 text-primary text-sm font-medium hover:text-primary-hover transition-colors"
                  >
                    Get Directions
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-surface-elevated border border-border-subtle flex items-center justify-center shrink-0">
                  <Clock size={24} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-text-main mb-1">Opening Hours</h3>
                  <p className="text-text-secondary whitespace-pre-line">
                    {business.openingHours}
                  </p>
                </div>
              </div>
            </div>
            
            {/* Map */}
            <div className="mt-4 rounded-2xl overflow-hidden h-64 border border-border-subtle bg-surface flex items-center justify-center relative">
              <iframe 
                 src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3684.9848704963647!2d88.3621899!3d22.542239499999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a02771fdaa76785%3A0x7d8a8725e9b40265!2sS.M.Motors!5e0!3m2!1sen!2sin!4v1786556661884!5m2!1sen!2sin" 
                 width="100%" 
                 height="100%" 
                 style={{ border: 0 }} 
                 allowFullScreen={true}
                 loading="lazy" 
                 referrerPolicy="no-referrer-when-downgrade"
                 title="S.M.Motors Location"
                 className="absolute inset-0"
               ></iframe>
            </div>
          </div>

          {/* Right Column - Estimate Form */}
          <div>
            <ContactForm />
          </div>

        </div>
      </div>
    </section>
  );
};
