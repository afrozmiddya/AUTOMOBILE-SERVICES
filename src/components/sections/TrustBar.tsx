import { SearchCheck, MessageCircle, Wrench, MapPin } from 'lucide-react';

const trustItems = [
  {
    icon: SearchCheck,
    title: 'Clear Diagnosis',
    description: 'Understand the problem before deciding what to do next.',
  },
  {
    icon: MessageCircle,
    title: 'Straightforward Communication',
    description: 'Know what needs attention and why.',
  },
  {
    icon: Wrench,
    title: 'Quality-Focused Work',
    description: 'Careful service focused on doing the job properly.',
  },
  {
    icon: MapPin,
    title: 'Local Workshop',
    description: 'Conveniently located for customers in Kolkata.',
  },
];

export const TrustBar = () => {
  return (
    <section className="bg-surface border-y border-border-subtle py-12">
      <div className="container-default">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {trustItems.map((item, index) => (
            <div key={index} className="flex flex-col items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary-soft flex items-center justify-center text-primary">
                <item.icon size={24} strokeWidth={2} />
              </div>
              <div>
                <h3 className="font-heading font-semibold text-text-main text-lg mb-2">
                  {item.title}
                </h3>
                <p className="text-text-secondary text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
