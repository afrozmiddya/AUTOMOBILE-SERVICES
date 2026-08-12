import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { getActiveServices } from '../../data/services';

export const ServicesSummary = () => {
  const services = getActiveServices().slice(0, 6); // Just show the top 6

  return (
    <section className="section-padding bg-background">
      <div className="container-default">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-16">
          <div className="max-w-2xl">
            <h2 className="heading-section mb-4">Find the Right Service for Your Vehicle</h2>
            <p className="text-lg text-text-secondary">
              Not sure where to start? Explore our core automobile services or tell us what your vehicle is experiencing.
            </p>
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-primary hover:text-primary-hover font-medium transition-colors"
          >
            <span>View All Services</span>
            <ArrowRight size={20} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <Link
              key={service.id}
              to={`/services/${service.slug}`}
              className="group glass-card overflow-hidden hover:border-primary/50 transition-all duration-300"
            >
              <div className="aspect-[16/9] overflow-hidden bg-surface-elevated">
                <img
                  src={service.image}
                  alt={service.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = 'https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&q=80';
                  }}
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-4 text-primary">
                  <service.icon size={24} strokeWidth={1.5} />
                  <h3 className="font-heading font-semibold text-xl text-text-main group-hover:text-primary transition-colors">
                    {service.name}
                  </h3>
                </div>
                <p className="text-text-secondary text-sm leading-relaxed">
                  {service.shortDescription}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
