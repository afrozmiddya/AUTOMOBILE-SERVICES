import { Phone, MessageCircle, Navigation } from 'lucide-react';
import { business } from '../../data/business';

export const MobileActionBar = () => {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface-elevated border-t border-border-subtle pb-safe">
      <div className="flex items-center justify-between px-2 py-2">
        <a
          href={`tel:${business.phone}`}
          className="flex-1 flex flex-col items-center justify-center gap-1 py-2 text-text-main hover:text-primary transition-colors"
          aria-label="Call Us"
        >
          <Phone size={20} />
          <span className="text-[10px] font-medium uppercase tracking-wider">Call</span>
        </a>
        <div className="w-[1px] h-8 bg-border-subtle"></div>
        <a
          href={`https://wa.me/${business.whatsapp.replace(/[^0-9]/g, '')}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex flex-col items-center justify-center gap-1 py-2 text-text-main hover:text-success transition-colors"
          aria-label="WhatsApp Us"
        >
          <MessageCircle size={20} />
          <span className="text-[10px] font-medium uppercase tracking-wider">WhatsApp</span>
        </a>
        <div className="w-[1px] h-8 bg-border-subtle"></div>
        <a
          href={business.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex flex-col items-center justify-center gap-1 py-2 text-text-main hover:text-primary transition-colors"
          aria-label="Get Directions"
        >
          <Navigation size={20} />
          <span className="text-[10px] font-medium uppercase tracking-wider">Directions</span>
        </a>
      </div>
    </div>
  );
};
