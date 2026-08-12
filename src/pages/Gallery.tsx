import { Helmet } from 'react-helmet-async';
import { seoConfig } from '../data/seo';
import { FinalCTA } from '../components/sections/FinalCTA';
import { useState } from 'react';
import { X } from 'lucide-react';

export const Gallery = () => {
  const seo = seoConfig['/gallery'];
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);

  const images = [
    { src: '/images/workshop/automobile-services-gallery-1.webp', alt: 'Workshop overview' },
    { src: '/images/workshop/automobile-services-gallery-2.webp', alt: 'Technician working on engine' },
    { src: '/images/vehicles/automobile-services-vehicle-1.webp', alt: 'Car on lift' },
    { src: '/images/workshop/automobile-services-gallery-3.webp', alt: 'Diagnostic scanning tool' },
    { src: '/images/vehicles/automobile-services-vehicle-2.webp', alt: 'Brake inspection' },
    { src: '/images/team/automobile-services-team-3.webp', alt: 'Service advisor speaking with customer' },
    { src: '/images/workshop/automobile-services-gallery-4.webp', alt: 'Wheel alignment machine' },
    { src: '/images/vehicles/automobile-services-vehicle-3.webp', alt: 'Completed service vehicle' }
  ];

  return (
    <>
      <Helmet>
        <title>{seo.title}</title>
        <meta name="description" content={seo.description} />
      </Helmet>

      <div className="pt-20 pb-12 bg-surface border-b border-border-subtle">
        <div className="container-default text-center max-w-3xl mx-auto">
          <h1 className="heading-hero mb-6">Our Workshop</h1>
          <p className="text-xl text-text-secondary leading-relaxed">
            Take a look inside Automobile Services and see the people, vehicles and equipment behind the work.
          </p>
        </div>
      </div>

      <section className="section-padding bg-background">
        <div className="container-default">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {images.map((img, idx) => (
              <button
                key={idx}
                className="aspect-square rounded-2xl overflow-hidden bg-surface-elevated relative group focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                onClick={() => setLightboxImg(img.src)}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = `https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&q=80&sig=${idx}`;
                  }}
                />
                <div className="absolute inset-0 bg-background/0 group-hover:bg-background/20 transition-colors"></div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxImg && (
        <div className="fixed inset-0 z-50 bg-background/95 backdrop-blur-md flex items-center justify-center p-4 lg:p-12">
          <button 
            className="absolute top-6 right-6 p-2 bg-surface rounded-full text-text-main hover:text-primary transition-colors focus:outline-none"
            onClick={() => setLightboxImg(null)}
          >
            <X size={24} />
          </button>
          <img 
            src={lightboxImg} 
            alt="Gallery view" 
            className="max-w-full max-h-full rounded-lg shadow-2xl"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&q=80';
            }}
          />
        </div>
      )}

      <FinalCTA />
    </>
  );
};
