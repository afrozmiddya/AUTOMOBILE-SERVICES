import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { getActiveServices } from '../data/services';
import { seoConfig } from '../data/seo';
import { ArrowRight } from 'lucide-react';
import { FinalCTA } from '../components/sections/FinalCTA';

export const Services = () => {
  const seo = seoConfig['/services'];
  const activeServices = getActiveServices();
  
  // Group services by category for structured display
  const categories = ['Mechanical', 'Electrical', 'AC & Cooling', 'Diagnostics', 'Wheels & Tyres'];

  return (
    <>
      <Helmet>
        <title>{seo.title}</title>
        <meta name="description" content={seo.description} />
      </Helmet>
      
      <div className="pt-20 pb-12 bg-surface border-b border-border-subtle">
        <div className="container-default text-center max-w-3xl mx-auto">
          <h1 className="heading-hero mb-6">Car Service & Repair in Kolkata</h1>
          <p className="text-xl text-text-secondary leading-relaxed">
            Explore our automobile services for routine maintenance, diagnostics and vehicle repair.
          </p>
        </div>
      </div>

      <div className="section-padding bg-background">
        <div className="container-default max-w-5xl">
          <div className="flex flex-col gap-20">
            {categories.map((category) => {
              const categoryServices = activeServices.filter(s => s.category === category);
              if (categoryServices.length === 0) return null;

              return (
                <div key={category}>
                  <h2 className="font-heading font-bold text-3xl text-text-main mb-8 border-b border-border-subtle pb-4">
                    {category} Services
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {categoryServices.map(service => (
                      <div key={service.id} className="bg-surface border border-border-subtle p-8 rounded-3xl group flex flex-col h-full hover:border-primary/50 transition-colors">
                        <div className="w-12 h-12 bg-primary-soft rounded-xl flex items-center justify-center text-primary mb-6">
                          <service.icon size={24} strokeWidth={1.5} />
                        </div>
                        <h3 className="font-heading font-bold text-2xl text-text-main mb-3">{service.name}</h3>
                        <p className="text-text-secondary leading-relaxed mb-8 flex-grow">
                          {service.description}
                        </p>
                        <Link 
                          to={`/services/${service.slug}`}
                          className="inline-flex items-center gap-2 text-primary hover:text-primary-hover font-medium mt-auto group-hover:translate-x-1 transition-transform"
                        >
                          Learn more about {service.name.toLowerCase()}
                          <ArrowRight size={18} />
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      
      <FinalCTA />
    </>
  );
};
