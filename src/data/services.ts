import { Wrench, Settings, Cog, Snowflake, Zap, Gauge, Disc, Battery, CircleDot, ClipboardCheck } from 'lucide-react';
import type { ElementType } from 'react';

export interface ServiceData {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  category: 'Mechanical' | 'Electrical' | 'AC & Cooling' | 'Diagnostics' | 'Wheels & Tyres' | 'General';
  icon: ElementType;
  image: string;
  active: boolean; // Set to true only if verified
  seo: {
    title: string;
    description: string;
    keyword: string;
  };
  faqs: { question: string; answer: string }[];
  relatedServices: string[];
}

export const services: ServiceData[] = [
  {
    id: 'car-servicing',
    slug: 'car-servicing',
    name: 'Car Servicing',
    shortDescription: 'Comprehensive car servicing to keep your vehicle running smoothly.',
    description: 'Our regular car servicing involves a thorough inspection and maintenance routine designed to ensure your vehicle is safe, reliable, and performing at its best.',
    category: 'Mechanical',
    icon: Wrench,
    image: '/images/services/automobile-services-car-servicing.webp',
    active: true, // Assuming this is a core verified service
    seo: {
      title: 'Car Servicing in Kolkata | Automobile Services',
      description: 'Professional car servicing in Kolkata. Regular maintenance and inspection to keep your vehicle reliable.',
      keyword: 'car servicing in Kolkata',
    },
    faqs: [
      { question: 'How often should I service my car?', answer: 'It is generally recommended to service your car every 10,000 km or 12 months, whichever comes first. However, check your manufacturer guidelines.' },
      { question: 'What does a full service include?', answer: 'A full service typically includes an oil and filter change, air filter replacement, fluid top-ups, and a comprehensive safety and mechanical inspection.' }
    ],
    relatedServices: ['engine-repair', 'car-diagnostics']
  },
  {
    id: 'car-repair',
    slug: 'car-repair',
    name: 'Car Repair',
    shortDescription: 'Expert repairs for all types of car issues.',
    description: 'We diagnose and repair a wide range of mechanical and electrical issues, ensuring your car is safe to drive.',
    category: 'Mechanical',
    icon: Settings,
    image: '/images/services/automobile-services-car-repair.webp',
    active: true,
    seo: {
      title: 'Car Repair in Kolkata | Automobile Services',
      description: 'Reliable car repair in Kolkata. We fix mechanical and electrical problems safely and effectively.',
      keyword: 'car repair in Kolkata',
    },
    faqs: [],
    relatedServices: ['car-servicing']
  },
  {
    id: 'engine-repair',
    slug: 'engine-repair',
    name: 'Engine Repair',
    shortDescription: 'Diagnosis and repair for engine problems.',
    description: 'From strange noises to performance drops, our team can identify and repair complex engine issues to restore your vehicle\'s power.',
    category: 'Mechanical',
    icon: Cog,
    image: '/images/services/automobile-services-engine-repair.webp',
    active: true,
    seo: {
      title: 'Car Engine Repair in Kolkata | Automobile Services',
      description: 'Professional engine repair in Kolkata. Diagnosis and fixes for all engine-related problems.',
      keyword: 'car engine repair Kolkata',
    },
    faqs: [],
    relatedServices: ['car-diagnostics']
  },
  {
    id: 'car-ac-service',
    slug: 'car-ac-service',
    name: 'Car AC Service',
    shortDescription: 'AC troubleshooting and cooling system service.',
    description: 'Stay comfortable on the road. We provide comprehensive AC servicing, leak detection, and regassing.',
    category: 'AC & Cooling',
    icon: Snowflake,
    image: '/images/services/automobile-services-ac-service.webp',
    active: true,
    seo: {
      title: 'Car AC Service & Repair in Kolkata | Automobile Services',
      description: 'Car AC service and repair in Kolkata. Keep your vehicle cool with our reliable AC troubleshooting and maintenance.',
      keyword: 'car AC service Kolkata',
    },
    faqs: [
      { question: 'Why is my car AC not blowing cold air?', answer: 'This could be due to a refrigerant leak, a faulty compressor, or a blocked condenser. A proper diagnosis is required.' }
    ],
    relatedServices: ['car-electrical-repair']
  },
  {
    id: 'car-electrical-repair',
    slug: 'car-electrical-repair',
    name: 'Car Electrical Repair',
    shortDescription: 'Resolving starting problems and electrical faults.',
    description: 'Modern vehicles rely heavily on electrical systems. We diagnose and repair wiring, alternators, and other electrical components.',
    category: 'Electrical',
    icon: Zap,
    image: '/images/services/automobile-services-electrical-repair.webp',
    active: true,
    seo: {
      title: 'Car Electrical Repair in Kolkata | Automobile Services',
      description: 'Expert car electrical repair in Kolkata. Diagnosis and fixes for starting issues, wiring, and vehicle electronics.',
      keyword: 'car electrical repair Kolkata',
    },
    faqs: [],
    relatedServices: ['battery-service', 'car-diagnostics']
  },
  {
    id: 'car-diagnostics',
    slug: 'car-diagnostics',
    name: 'Car Diagnostics',
    shortDescription: 'Advanced fault identification and scanning.',
    description: 'If a warning light is on, our diagnostic tools connect to your vehicle\'s computer to pinpoint the exact issue quickly and accurately.',
    category: 'Diagnostics',
    icon: Gauge,
    image: '/images/services/automobile-services-diagnostics.webp',
    active: true,
    seo: {
      title: 'Car Diagnostics in Kolkata | Automobile Services',
      description: 'Accurate car diagnostics in Kolkata. We use advanced scanning tools to identify faults and dashboard warning lights.',
      keyword: 'car diagnostics Kolkata',
    },
    faqs: [
      { question: 'What does the check engine light mean?', answer: 'The check engine light indicates that the vehicle\'s computer has detected a fault. It requires a diagnostic scan to read the specific error code.' }
    ],
    relatedServices: ['engine-repair', 'car-electrical-repair']
  },
  {
    id: 'brake-service',
    slug: 'brake-service',
    name: 'Brake Service',
    shortDescription: 'Brake pad replacement and system inspection.',
    description: 'Ensure your safety with our comprehensive brake service, including pad checks, rotor inspection, and fluid checks.',
    category: 'Mechanical',
    icon: Disc,
    image: '/images/services/automobile-services-brake-service.webp',
    active: false, // Wait for verification
    seo: {
      title: 'Car Brake Service in Kolkata | Automobile Services',
      description: 'Reliable car brake service in Kolkata. Pad replacement and safety inspections.',
      keyword: 'car brake service Kolkata',
    },
    faqs: [],
    relatedServices: ['car-servicing']
  },
  {
    id: 'battery-service',
    slug: 'battery-service',
    name: 'Battery Service',
    shortDescription: 'Battery testing and replacement.',
    description: 'Don\'t get stranded. We test your battery\'s health and provide replacements when necessary.',
    category: 'Electrical',
    icon: Battery,
    image: '/images/services/automobile-services-battery-service.webp',
    active: false, // Wait for verification
    seo: {
      title: 'Car Battery Service in Kolkata | Automobile Services',
      description: 'Car battery testing and replacement in Kolkata.',
      keyword: 'car battery service Kolkata',
    },
    faqs: [],
    relatedServices: ['car-electrical-repair']
  },
  {
    id: 'wheel-alignment',
    slug: 'wheel-alignment',
    name: 'Wheel Alignment',
    shortDescription: 'Precision wheel alignment and balancing.',
    description: 'Improve handling and extend tyre life with proper wheel alignment and balancing services.',
    category: 'Wheels & Tyres',
    icon: CircleDot,
    image: '/images/services/automobile-services-wheel-alignment.webp',
    active: false, // Wait for verification
    seo: {
      title: 'Wheel Alignment in Kolkata | Automobile Services',
      description: 'Professional wheel alignment in Kolkata.',
      keyword: 'wheel alignment Kolkata',
    },
    faqs: [],
    relatedServices: ['tyre-service']
  },
  {
    id: 'tyre-service',
    slug: 'tyre-service',
    name: 'Tyre Service',
    shortDescription: 'Tyre inspection, repair, and replacement.',
    description: 'We inspect tyres for wear, repair punctures, and provide new tyre fitting.',
    category: 'Wheels & Tyres',
    icon: CircleDot,
    image: '/images/services/automobile-services-tyre-service.webp',
    active: false, // Wait for verification
    seo: {
      title: 'Car Tyre Service in Kolkata | Automobile Services',
      description: 'Tyre fitting and repair in Kolkata.',
      keyword: 'car tyre service Kolkata',
    },
    faqs: [],
    relatedServices: ['wheel-alignment']
  }
];

export const getActiveServices = () => services.filter(service => service.active);
export const getServiceBySlug = (slug: string) => services.find(service => service.slug === slug);
