import { Link } from 'react-router-dom';
import { Phone, MessageCircle, Mail, MapPin } from 'lucide-react';
import { business } from '../../data/business';
import { footerNavigation } from '../../data/navigation';
import { getActiveServices } from '../../data/services';

export const Footer = () => {
  const currentYear = new Date().getFullYear();
  const activeServices = getActiveServices().slice(0, 6); // show up to 6 services in footer

  return (
    <footer className="bg-background-secondary border-t border-border-subtle pt-16 pb-24 md:pb-8">
      <div className="container-default">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand & Description */}
          <div className="flex flex-col gap-6">
            <Link to="/" className="flex items-center gap-2">
              <span className="font-heading font-bold text-2xl text-text-main tracking-tight uppercase">
                Automobile<span className="text-primary">.</span>
              </span>
            </Link>
            <p className="text-text-secondary leading-relaxed">
              {business.descriptor} in {business.city}. We focus on proper inspection, clear communication and careful service.
            </p>
            <div className="flex items-center gap-4">
              <a
                href={business.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary-hover transition-colors"
              >
                <MapPin size={16} />
                Get Directions
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6">Quick Links</h3>
            <ul className="flex flex-col gap-4">
              {footerNavigation.main.map((item) => (
                <li key={item.name}>
                  <Link to={item.href} className="text-text-secondary hover:text-primary transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6">Services</h3>
            <ul className="flex flex-col gap-4">
              {activeServices.map((service) => (
                <li key={service.id}>
                  <Link to={`/services/${service.slug}`} className="text-text-secondary hover:text-primary transition-colors">
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6">Contact Us</h3>
            <ul className="flex flex-col gap-4">
              <li>
                <a href={`tel:${business.phone}`} className="flex items-start gap-3 text-text-secondary hover:text-primary transition-colors">
                  <Phone size={20} className="shrink-0 mt-0.5" />
                  <span>{business.phone}</span>
                </a>
              </li>
              <li>
                <a href={`https://wa.me/${business.whatsapp.replace(/[^0-9]/g, '')}`} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 text-text-secondary hover:text-primary transition-colors">
                  <MessageCircle size={20} className="shrink-0 mt-0.5" />
                  <span>{business.whatsapp}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${business.email}`} className="flex items-start gap-3 text-text-secondary hover:text-primary transition-colors">
                  <Mail size={20} className="shrink-0 mt-0.5" />
                  <span>{business.email}</span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-text-secondary">
                  <MapPin size={20} className="shrink-0 mt-0.5" />
                  <span>{business.address}, {business.city}, {business.state} {business.postalCode}</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border-subtle flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-text-muted">
            &copy; {currentYear} {business.businessName}. All rights reserved.
          </p>
          <ul className="flex items-center gap-6">
            {footerNavigation.legal.map((item) => (
              <li key={item.name}>
                <Link to={item.href} className="text-sm text-text-muted hover:text-text-main transition-colors">
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
};
