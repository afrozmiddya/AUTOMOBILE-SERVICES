import { CheckCircle2 } from 'lucide-react';

const reasons = [
  {
    title: 'PROPER DIAGNOSIS',
    description: 'We start by understanding the vehicle\'s symptoms and identifying the issue that needs attention.'
  },
  {
    title: 'CLEAR COMMUNICATION',
    description: 'We explain the work in straightforward language instead of hiding behind technical terms.'
  },
  {
    title: 'CAREFUL WORKMANSHIP',
    description: 'Every service should be approached with attention to the vehicle and the actual problem.'
  },
  {
    title: 'CUSTOMER-FIRST SERVICE',
    description: 'Our goal is not simply to complete a job. It is to give you a clear and dependable service experience.'
  }
];

export const WhyChooseUs = () => {
  return (
    <section className="section-padding bg-surface-elevated">
      <div className="container-default">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface border border-border-subtle mb-6">
              <span className="text-xs font-semibold tracking-wider uppercase text-text-secondary">
                WHY AUTOMOBILE SERVICES
              </span>
            </div>
            
            <h2 className="heading-section mb-6">
              Your Vehicle Deserves More Than a Quick Fix.
            </h2>
            
            <p className="text-lg text-text-secondary mb-10 leading-relaxed">
              A good repair starts with understanding the problem. We focus on proper inspection, clear communication and careful service so you know what is being worked on before the work moves forward.
            </p>
            
            <div className="flex flex-col gap-6">
              {reasons.map((reason, idx) => (
                <div key={idx} className="flex items-start gap-4">
                  <CheckCircle2 size={24} className="text-primary shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-heading font-semibold text-text-main mb-1 tracking-wide">
                      {reason.title}
                    </h3>
                    <p className="text-text-secondary text-sm leading-relaxed">
                      {reason.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden">
              <img
                src="/images/workshop/automobile-services-inspection.webp"
                alt="Automobile Services Workshop Inspection"
                className="w-full h-full object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = 'https://images.unsplash.com/photo-1503375894101-209b55eb8431?auto=format&fit=crop&q=80';
                }}
              />
            </div>
            <div className="absolute -bottom-8 -left-8 bg-surface p-6 rounded-2xl border border-border-subtle shadow-xl max-w-xs hidden md:block">
              <div className="flex items-center gap-4 mb-2">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                  <span className="font-heading font-bold text-xl text-primary">100%</span>
                </div>
                <div>
                  <h4 className="font-bold text-text-main">Transparent</h4>
                  <p className="text-xs text-text-secondary">Service Experience</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
