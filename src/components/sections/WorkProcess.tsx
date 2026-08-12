const processSteps = [
  {
    number: '01',
    title: 'Tell Us the Problem',
    description: 'Call, WhatsApp or send us your service enquiry.'
  },
  {
    number: '02',
    title: 'Vehicle Inspection',
    description: 'We assess the vehicle and understand the issue.'
  },
  {
    number: '03',
    title: 'Diagnosis & Estimate',
    description: 'We identify the work that may be required and discuss the next step with you.'
  },
  {
    number: '04',
    title: 'Service or Repair',
    description: 'The agreed work is carried out on the vehicle.'
  },
  {
    number: '05',
    title: 'Final Check',
    description: 'The vehicle receives a final inspection before completion.'
  },
  {
    number: '06',
    title: 'Drive Away',
    description: 'Your vehicle is ready for the next journey.'
  }
];

export const WorkProcess = () => {
  return (
    <section className="section-padding bg-background relative overflow-hidden">
      <div className="container-default relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="heading-section mb-4">From Diagnosis to Drive-Away</h2>
          <p className="text-lg text-text-secondary">
            Our straightforward process ensures you know exactly what's happening with your vehicle at every stage.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative">
          {/* Connecting line for desktop */}
          <div className="hidden lg:block absolute top-12 left-[16.66%] right-[16.66%] h-[2px] bg-border-subtle -z-10"></div>
          
          {processSteps.map((step, index) => (
            <div key={index} className="flex flex-col items-center text-center relative group">
              <div className="w-24 h-24 rounded-full bg-surface-elevated border-4 border-background flex items-center justify-center mb-6 shadow-xl transition-transform duration-300 group-hover:scale-110">
                <span className="font-heading font-bold text-3xl text-primary">{step.number}</span>
              </div>
              <h3 className="font-heading font-semibold text-xl text-text-main mb-3">
                {step.title}
              </h3>
              <p className="text-text-secondary text-sm leading-relaxed max-w-[260px]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
