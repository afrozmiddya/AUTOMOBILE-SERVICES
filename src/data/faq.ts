export interface FAQData {
  id: string;
  category: 'General Service' | 'Repairs' | 'AC' | 'Electrical' | 'Appointments';
  question: string;
  answer: string;
}

export const faqs: FAQData[] = [
  {
    id: 'faq-1',
    category: 'General Service',
    question: 'How often should I service my car?',
    answer: 'It is recommended to service your car every 10,000 km or once a year, whichever comes first. Regular servicing helps identify potential issues before they become major problems.'
  },
  {
    id: 'faq-2',
    category: 'General Service',
    question: 'What are the signs that my car may need servicing?',
    answer: 'Common signs include strange noises, poor performance, a drop in fuel efficiency, unusual vibrations, or warning lights appearing on your dashboard.'
  },
  {
    id: 'faq-3',
    category: 'AC',
    question: 'Do you provide car AC service?',
    answer: 'Yes, we offer comprehensive car AC servicing, including leak detection, regassing, and compressor repair to ensure your cooling system works effectively.'
  },
  {
    id: 'faq-4',
    category: 'Electrical',
    question: 'Do you handle car electrical problems?',
    answer: 'Yes, we diagnose and repair all types of vehicle electrical issues, from starting problems and battery replacements to complex wiring and sensor faults.'
  },
  {
    id: 'faq-5',
    category: 'Appointments',
    question: 'Do I need an appointment?',
    answer: 'While we try to accommodate walk-ins, we highly recommend booking an appointment so we can dedicate the necessary time to inspect and diagnose your vehicle properly.'
  },
  {
    id: 'faq-6',
    category: 'Appointments',
    question: 'Can I contact Automobile Services on WhatsApp?',
    answer: 'Yes, you can easily reach us via WhatsApp for quick enquiries, estimates, or to schedule a service.'
  },
  {
    id: 'faq-7',
    category: 'Appointments',
    question: 'Where is Automobile Services located?',
    answer: 'We are located in Kolkata. You can find our exact location and get directions using the Google Maps link on our contact page.'
  }
];

export const getFaqsByCategory = (category: string) => faqs.filter(faq => faq.category === category);
