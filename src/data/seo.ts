export interface SEOData {
  title: string;
  description: string;
  keywords: string;
  ogImage: string;
}

export const defaultSEO: SEOData = {
  title: 'Car Service & Repair in Kolkata | Automobile Services',
  description: 'Professional car service, repair and maintenance in Kolkata. We provide routine servicing, diagnostics, and mechanical repairs.',
  keywords: 'car service in Kolkata, car servicing in Kolkata, car repair in Kolkata, car workshop Kolkata, car service center Kolkata, automobile service Kolkata',
  ogImage: '/images/brand/og-image.webp' // [VERIFY BUSINESS DATA]
};

export const seoConfig = {
  '/': {
    title: 'Car Service & Repair in Kolkata | Automobile Services',
    description: 'Professional car service and repair in Kolkata. From routine servicing to diagnostics and repairs, Automobile Services helps keep your vehicle running reliably.',
  },
  '/services': {
    title: 'Car Service & Repair Services in Kolkata | Automobile Services',
    description: 'Explore our comprehensive automobile services including routine maintenance, diagnostics, AC service, and electrical vehicle repair.',
  },
  '/about': {
    title: 'About Automobile Services | Car Service in Kolkata',
    description: 'Learn about Automobile Services, a professional and trusted local car service and repair business in Kolkata.',
  },
  '/contact': {
    title: 'Contact Automobile Services | Car Service in Kolkata',
    description: 'Get in touch with Automobile Services for all your car repair and maintenance needs. Request a free estimate today.',
  },
  '/reviews': {
    title: 'Customer Reviews | Automobile Services Kolkata',
    description: 'Read reviews from our satisfied customers in Kolkata and see why they trust us for their car servicing and repairs.',
  },
  '/faq': {
    title: 'Car Service & Repair FAQs | Automobile Services',
    description: 'Find answers to frequently asked questions about car servicing, AC repair, electrical issues, and appointments.',
  },
  '/why-us': {
    title: 'Why Choose Automobile Services? | Kolkata',
    description: 'Discover why Automobile Services is the preferred choice for reliable, straightforward, and professional car repair in Kolkata.',
  },
  '/gallery': {
    title: 'Inside Our Workshop | Automobile Services Kolkata',
    description: 'Take a look inside our workshop and see the real people, equipment, and vehicles behind our professional car services.',
  },
  '/projects': {
    title: 'Real Service Case Studies | Automobile Services',
    description: 'View real case studies of vehicles we have diagnosed and repaired at Automobile Services.',
  },
  '/terms': {
    title: 'Terms & Conditions | Automobile Services',
    description: 'Terms and conditions for automobile service and repair at Automobile Services in Kolkata.',
  }
};
