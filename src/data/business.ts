export interface BusinessData {
  businessName: string;
  descriptor: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  city: string;
  state: string;
  postalCode: string;
  latitude: number | null;
  longitude: number | null;
  openingHours: string;
  googleMapsUrl: string;
  googleBusinessUrl: string;
  socialLinks: {
    facebook?: string;
    instagram?: string;
    twitter?: string;
  };
  logo: {
    light: string;
    dark: string;
    icon: string;
  };
}

export const business: BusinessData = {
  businessName: 'Automobile Services',
  descriptor: 'Professional Car Service, Repair & Maintenance',
  phone: '089020 31277',
  whatsapp: '078119 60671',
  email: 'hello@automobileservices.com',
  address: 'S.M.Motors, Ustad Enayet Khan Ave, Park Circus, Elgin',
  city: 'Kolkata',
  state: 'West Bengal',
  postalCode: '700017',
  latitude: 22.5422395,
  longitude: 88.3621899,
  openingHours: 'Mon - Sat: 9:00 AM – 8:00 PM\nSunday: Closed',
  googleMapsUrl: '[VERIFY BUSINESS DATA]',
  googleBusinessUrl: 'https://share.google/W4e0iJzaR5D2xDx8L',
  socialLinks: {},
  logo: {
    light: '/images/brand/automobile-services-logo-light.svg',
    dark: '/images/brand/automobile-services-logo-dark.svg',
    icon: '/images/brand/favicon.svg'
  }
};
