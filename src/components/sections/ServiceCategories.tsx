import { Link } from 'react-router-dom';
import { getActiveServices } from '../../data/services';
import { ArrowRight } from 'lucide-react';

export const ServiceCategories = () => {
  const activeServices = getActiveServices();
  const categories = ['Mechanical', 'Electrical', 'AC & Cooling', 'Diagnostics', 'Wheels & Tyres'];

  return (
    <section className="section-padding bg-background border-t border-border-subtle">
      <div className="container-default">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="heading-section mb-4">Complete Automobile Services</h2>
          <p className="text-lg text-text-secondary">
            From essential maintenance to complex electrical diagnosis.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category) => {
            const categoryServices = activeServices.filter(s => s.category === category);
            if (categoryServices.length === 0) return null; // Don't show empty categories

            return (
              <div key={category} className="bg-surface p-8 rounded-3xl border border-border-subtle">
                <h3 className="font-heading font-bold text-xl text-text-main mb-6 pb-4 border-b border-border-subtle">
                  {category}
                </h3>
                <ul className="flex flex-col gap-4">
                  {categoryServices.map(service => (
                    <li key={service.id}>
                      <Link
                        to={`/services/${service.slug}`}
                        className="group flex items-center justify-between text-text-secondary hover:text-primary transition-colors"
                      >
                        <span className="font-medium">{service.name}</span>
                        <ArrowRight size={16} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
