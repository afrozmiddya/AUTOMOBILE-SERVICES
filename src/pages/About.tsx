import { Helmet } from 'react-helmet-async';
import { seoConfig } from '../data/seo';
import { FinalCTA } from '../components/sections/FinalCTA';
import { CheckCircle2 } from 'lucide-react';

export const About = () => {
  const seo = seoConfig['/about'];

  return (
    <>
      <Helmet>
        <title>{seo.title}</title>
        <meta name="description" content={seo.description} />
      </Helmet>

      {/* Hero */}
      <div className="pt-20 pb-12 bg-surface border-b border-border-subtle">
        <div className="container-default text-center max-w-3xl mx-auto">
          <h1 className="heading-hero mb-6">About Automobile Services</h1>
          <p className="text-xl text-text-secondary leading-relaxed">
            Automobile Services is a local automobile service and repair business focused on helping car owners maintain, diagnose and repair their vehicles.
          </p>
        </div>
      </div>

      <section className="section-padding bg-background">
        <div className="container-default">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <h2 className="heading-section mb-6">We Believe Good Service Starts With Understanding the Problem.</h2>
              <div className="text-lg text-text-secondary leading-relaxed flex flex-col gap-6">
                <p>
                  Vehicle problems are not always straightforward. That's why our approach begins with understanding the symptoms, inspecting the vehicle and communicating what needs attention.
                </p>
                <p>
                  Too often, car owners are left in the dark about what is actually being done to their vehicles. At Automobile Services, we prioritize clear communication over confusing technical jargon. Before any repair begins, we ensure you understand the diagnosis and the estimated cost.
                </p>
                
                <ul className="flex flex-col gap-4 mt-4">
                  {[
                    'Locally owned and operated in Kolkata',
                    'Focus on physical inspection and accurate diagnosis',
                    'Clear explanation of all required work',
                    'Practical and reliable service solutions'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-text-main">
                      <CheckCircle2 size={20} className="text-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-surface mt-8">
                <img 
                  src="/images/team/automobile-services-team-1.webp" 
                  alt="Automobile Services Team"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1635835922380-4cf89d6fa33c?auto=format&fit=crop&q=80';
                  }}
                />
              </div>
              <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-surface">
                <img 
                  src="/images/team/automobile-services-team-2.webp" 
                  alt="Automobile Services Workshop"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1599256621730-535171e2898c?auto=format&fit=crop&q=80';
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
};
