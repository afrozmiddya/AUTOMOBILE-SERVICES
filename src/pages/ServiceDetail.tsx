import { useParams, Link, Navigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { getServiceBySlug, getActiveServices } from '../data/services';
import { getServiceDetail } from '../data/serviceDetails';
import { ArrowRight, CheckCircle2, AlertTriangle, ShieldCheck } from 'lucide-react';
import { FinalCTA } from '../components/sections/FinalCTA';
import { ContactForm } from '../components/forms/ContactForm';
import { twMerge } from 'tailwind-merge';

export const ServiceDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  
  if (!slug) return <Navigate to="/services" replace />;
  
  const service = getServiceBySlug(slug);
  const detail = getServiceDetail(slug);
  
  // If service doesn't exist or isn't active, redirect to services overview
  if (!service || !detail) return <Navigate to="/services" replace />;

  const relatedServices = service.relatedServices
    .map(relSlug => getServiceBySlug(relSlug))
    .filter(Boolean) as typeof service[];

  return (
    <>
      <Helmet>
        <title>{service.seo.title}</title>
        <meta name="description" content={service.seo.description} />
      </Helmet>
      
      {/* Hero Section */}
      <div className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden bg-background">
        <div className="absolute inset-0 z-0">
          <img
            src={service.image}
            alt={service.name}
            className="w-full h-full object-cover object-center opacity-30"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&q=80';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/50"></div>
        </div>

        <div className="container-default relative z-10">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-2 text-sm text-text-secondary mb-8">
            <Link to="/" className="hover:text-primary transition-colors">Home</Link>
            <span className="text-border-strong">/</span>
            <Link to="/services" className="hover:text-primary transition-colors">Services</Link>
            <span className="text-border-strong">/</span>
            <span className="text-text-main font-medium">{service.name}</span>
          </nav>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-xl bg-surface border border-border-subtle mb-6">
              <service.icon size={20} className="text-primary" />
              <span className="text-sm font-semibold tracking-wide text-text-main">
                {service.category}
              </span>
            </div>
            
            <h1 className="heading-hero mb-6">{service.name}</h1>
            <p className="text-xl text-text-secondary leading-relaxed">
              {detail.introduction}
            </p>
          </div>
        </div>
      </div>

      {/* Main Content & Sidebar layout */}
      <section className="section-padding bg-background">
        <div className="container-default">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-20">
            
            {/* Left Content */}
            <div className="lg:col-span-2 flex flex-col gap-12">
              
              <div>
                <h2 className="font-heading font-bold text-2xl text-text-main mb-6 flex items-center gap-3">
                  <AlertTriangle className="text-warning" size={24} />
                  When Your Vehicle May Need This
                </h2>
                <ul className="flex flex-col gap-4">
                  {detail.whenNeeded.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-text-secondary bg-surface p-4 rounded-xl border border-border-subtle">
                      <span className="w-1.5 h-1.5 rounded-full bg-warning mt-2 shrink-0"></span>
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="font-heading font-bold text-2xl text-text-main mb-6 flex items-center gap-3">
                  <CheckCircle2 className="text-success" size={24} />
                  What the Service Includes
                </h2>
                <ul className="flex flex-col gap-4">
                  {detail.whatIncludes.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-text-secondary bg-surface p-4 rounded-xl border border-border-subtle">
                      <CheckCircle2 size={20} className="text-success shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-surface-elevated p-8 rounded-3xl border border-border-subtle relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-10">
                  <service.icon size={120} />
                </div>
                <div className="relative z-10">
                  <h2 className="font-heading font-bold text-2xl text-text-main mb-4">Our Approach</h2>
                  <p className="text-text-secondary leading-relaxed text-lg">
                    {detail.ourApproach}
                  </p>
                </div>
              </div>

              <div>
                <h2 className="font-heading font-bold text-2xl text-text-main mb-6 flex items-center gap-3">
                  <ShieldCheck className="text-primary" size={24} />
                  Why This Service Matters
                </h2>
                <p className="text-text-secondary leading-relaxed text-lg bg-surface p-6 rounded-2xl border-l-4 border-l-primary">
                  {detail.whyMatters}
                </p>
              </div>

              {/* Service FAQs */}
              {service.faqs.length > 0 && (
                <div>
                  <h2 className="font-heading font-bold text-2xl text-text-main mb-6">Service FAQs</h2>
                  <div className="flex flex-col gap-4">
                    {service.faqs.map((faq, idx) => (
                      <div key={idx} className="bg-surface p-6 rounded-2xl border border-border-subtle">
                        <h3 className="font-heading font-medium text-lg text-text-main mb-2">{faq.question}</h3>
                        <p className="text-text-secondary">{faq.answer}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
            </div>

            {/* Right Sidebar */}
            <div className="lg:col-span-1 flex flex-col gap-8">
              
              <div className="sticky top-24">
                <ContactForm />
                
                {relatedServices.length > 0 && (
                  <div className="mt-8 bg-surface p-6 rounded-3xl border border-border-subtle">
                    <h3 className="font-heading font-bold text-lg text-text-main mb-4">Related Services</h3>
                    <ul className="flex flex-col gap-3">
                      {relatedServices.map(rel => (
                        <li key={rel.id}>
                          <Link 
                            to={`/services/${rel.slug}`}
                            className="group flex items-center justify-between p-3 rounded-xl hover:bg-surface-elevated transition-colors border border-transparent hover:border-border-subtle"
                          >
                            <div className="flex items-center gap-3">
                              <rel.icon size={18} className="text-text-muted group-hover:text-primary transition-colors" />
                              <span className="text-sm font-medium text-text-secondary group-hover:text-text-main transition-colors">{rel.name}</span>
                            </div>
                            <ArrowRight size={16} className="text-text-muted opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
              
            </div>

          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
};
