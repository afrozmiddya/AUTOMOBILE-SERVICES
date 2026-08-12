export const WorkshopGallery = () => {
  const images = [
    { src: '/images/workshop/automobile-services-workshop-1.webp', alt: 'Automobile Services Workshop Interior' },
    { src: '/images/workshop/automobile-services-workshop-2.webp', alt: 'Mechanic inspecting engine' },
    { src: '/images/workshop/automobile-services-workshop-3.webp', alt: 'Car on the lift' },
    { src: '/images/workshop/automobile-services-workshop-4.webp', alt: 'Diagnostics equipment' }
  ];

  return (
    <section className="section-padding bg-surface">
      <div className="container-default text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-background border border-border-subtle mb-6">
          <span className="text-xs font-semibold tracking-wider uppercase text-text-secondary">
            INSIDE THE WORKSHOP
          </span>
        </div>
        
        <h2 className="heading-section mb-6">Real Work. Real Workshop.</h2>
        
        <p className="text-lg text-text-secondary max-w-2xl mx-auto mb-12">
          Take a look inside Automobile Services and see the people, vehicles and equipment behind the work.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {images.map((img, index) => (
            <div key={index} className="aspect-square rounded-2xl overflow-hidden bg-surface-elevated">
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = `https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&q=80&w=400&h=400&sig=${index}`; // Placeholder
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
