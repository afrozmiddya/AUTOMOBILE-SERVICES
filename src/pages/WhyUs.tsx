import { Helmet } from 'react-helmet-async';
import { seoConfig } from '../data/seo';
import { FinalCTA } from '../components/sections/FinalCTA';
import { SearchCheck, MessageCircle, Wrench, HeartHandshake, MapPin } from 'lucide-react';

export const WhyUs = () => {
  const seo = seoConfig['/why-us'];

  const reasons = [
    {
      icon: SearchCheck,
      title: 'Proper Diagnosis',
      description: 'We don\'t guess. We use physical inspection and diagnostic tools to find the root cause of the problem before replacing parts.'
    },
    {
      icon: MessageCircle,
      title: 'Clear Communication',
      description: 'We explain the diagnosis, the required work, and the estimate in straightforward language. No hidden fees or surprises.'
    },
    {
      icon: Wrench,
      title: 'Careful Workmanship',
      description: 'Every vehicle is serviced with attention to detail. We focus on doing the job properly, not just quickly.'
    },
    {
      icon: HeartHandshake,
      title: 'Customer Focus',
      description: 'Our priority is your safety and satisfaction. We recommend what your car actually needs.'
    },
    {
      icon: MapPin,
      title: 'Local Convenience',
      description: 'Conveniently located in Kolkata, making it easy for you to drop off your vehicle and get back on the road.'
    }
  ];

  return (
    <>
      <Helmet>
        <title>{seo.title}</title>
        <meta name="description" content={seo.description} />
      </Helmet>

      <div className="pt-20 pb-12 bg-surface border-b border-border-subtle">
        <div className="container-default text-center max-w-3xl mx-auto">
          <h1 className="heading-hero mb-6">Why Choose Automobile Services?</h1>
          <p className="text-xl text-text-secondary leading-relaxed">
            We focus on proper diagnosis, clear communication, and careful service.
          </p>
        </div>
      </div>

      <section className="section-padding bg-background">
        <div className="container-default">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reasons.map((reason, idx) => (
              <div key={idx} className="bg-surface p-8 rounded-3xl border border-border-subtle hover:border-primary/30 transition-colors">
                <div className="w-14 h-14 bg-primary-soft rounded-xl flex items-center justify-center text-primary mb-6">
                  <reason.icon size={28} strokeWidth={1.5} />
                </div>
                <h3 className="font-heading font-bold text-xl text-text-main mb-3">{reason.title}</h3>
                <p className="text-text-secondary leading-relaxed">
                  {reason.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-20 rounded-3xl overflow-hidden aspect-video md:aspect-[21/9] relative">
            <img 
              src="/images/workshop/automobile-services-why-us.webp" 
              alt="Automobile Services Workshop"
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&q=80';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
};
