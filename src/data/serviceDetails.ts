import { getServiceBySlug } from './services';

export interface ServiceDetailContent {
  slug: string;
  introduction: string;
  whenNeeded: string[];
  whatIncludes: string[];
  ourApproach: string;
  whyMatters: string;
}

export const serviceDetails: Record<string, ServiceDetailContent> = {
  'car-servicing': {
    slug: 'car-servicing',
    introduction: 'Regular car servicing is essential for maintaining the health, safety, and efficiency of your vehicle. At Automobile Services, we provide thorough inspections and maintenance routines that catch small issues before they become expensive repairs.',
    whenNeeded: [
      'Every 10,000 kilometres or 12 months (whichever comes first)',
      'Before a long road trip or significant journey',
      'When you notice a decrease in fuel efficiency or performance',
      'If your vehicle is difficult to start in the morning',
      'When the service light appears on your dashboard'
    ],
    whatIncludes: [
      'Comprehensive safety and mechanical inspection',
      'Engine oil and oil filter replacement',
      'Air filter and cabin filter check and replacement if necessary',
      'Brake pad, rotor, and fluid inspection',
      'Tyre pressure check and tread wear analysis',
      'Battery health and voltage testing',
      'Top-up of essential fluids (coolant, brake fluid, washer fluid)'
    ],
    ourApproach: 'We don\'t just tick boxes. Our mechanics physically inspect every critical component of your vehicle. We follow manufacturer guidelines but also apply our practical workshop experience to identify wear and tear specific to Kolkata\'s driving conditions.',
    whyMatters: 'Skipping regular servicing accelerates engine wear, reduces fuel economy, and compromises safety. A well-maintained vehicle is more reliable, holds its resale value better, and is significantly safer to drive.'
  },
  'car-repair': {
    slug: 'car-repair',
    introduction: 'When your car breaks down or isn\'t running right, you need a workshop that can correctly identify and fix the problem without unnecessary parts replacement. We handle all major and minor mechanical repairs.',
    whenNeeded: [
      'Unusual knocking, grinding, or squealing noises',
      'Vibrations through the steering wheel or pedals',
      'Fluid leaks under the vehicle (oil, coolant, transmission fluid)',
      'Excessive exhaust smoke or unusual smells',
      'Spongy brakes or difficulty shifting gears'
    ],
    whatIncludes: [
      'Suspension repairs (shocks, struts, control arms)',
      'Transmission servicing and repairs',
      'Exhaust system repair and replacement',
      'Clutch replacement and adjustment',
      'Cooling system repairs (radiators, water pumps, thermostats)'
    ],
    ourApproach: 'We prioritize finding the root cause of the failure. Rather than just replacing a broken part, we investigate why it broke in the first place to prevent a recurrence. We explain the required repair clearly before any work begins.',
    whyMatters: 'Ignoring mechanical issues rarely makes them go away; they usually compound into more severe and expensive damage. Prompt repairs keep small problems small and ensure the vehicle remains safe on the road.'
  },
  'engine-repair': {
    slug: 'engine-repair',
    introduction: 'The engine is the heart of your vehicle. Our technicians have the expertise to diagnose and repair complex engine issues, from minor misfires to major internal mechanical faults.',
    whenNeeded: [
      'Check Engine Light is illuminated or flashing',
      'Engine misfires, hesitates, or stalls',
      'Significant loss of power or acceleration',
      'Overheating or rapid coolant consumption',
      'Loud metallic knocking or tapping from the engine bay'
    ],
    whatIncludes: [
      'Cylinder head gasket replacement',
      'Timing belt or timing chain replacement',
      'Valve clearance adjustments and repairs',
      'Piston ring and bearing replacement (Engine rebuilds)',
      'Fuel injector cleaning and replacement',
      'Ignition system repairs (spark plugs, coils)'
    ],
    ourApproach: 'Engine diagnostics require precision. We use advanced scanning tools combined with physical compression and leak-down tests to pinpoint the exact internal fault before tearing the engine down. This prevents guesswork.',
    whyMatters: 'The engine is the most expensive component of your vehicle. Professional, precise repairs are critical to restoring performance and avoiding complete engine failure.'
  },
  'car-ac-service': {
    slug: 'car-ac-service',
    introduction: 'Driving in Kolkata without a functioning AC is uncomfortable and exhausting. We provide comprehensive air conditioning services, from routine regassing to complex leak detection and compressor repairs.',
    whenNeeded: [
      'AC is blowing warm or hot air',
      'Weak airflow from the vents',
      'Musty, damp, or foul odours when the AC is turned on',
      'Unusual rattling or hissing noises when the AC operates',
      'The AC clutch fails to engage'
    ],
    whatIncludes: [
      'Refrigerant recovery, vacuuming, and precise regassing',
      'UV dye leak detection test',
      'AC compressor and clutch testing/replacement',
      'Condenser cleaning and repair',
      'Evaporator coil inspection',
      'Cabin air filter replacement and system sanitization'
    ],
    ourApproach: 'An AC system is a sealed loop; if it needs gas, it usually means there is a leak. We don\'t just "top up" the gas; we use UV dye and pressure testing to find and fix the leak so your AC stays cold.',
    whyMatters: 'A properly functioning AC not only keeps you comfortable but also dehumidifies the cabin, which is essential for quickly defogging windows during the monsoon season for safe visibility.'
  },
  'car-electrical-repair': {
    slug: 'car-electrical-repair',
    introduction: 'Modern cars are essentially computers on wheels. When electrical gremlins strike, you need technicians who understand wiring diagrams, sensors, and complex automotive electronics.',
    whenNeeded: [
      'Car refuses to start or cranks very slowly',
      'Headlights, indicators, or brake lights fail',
      'Power windows, locks, or infotainment systems stop working',
      'Battery keeps draining overnight',
      'Multiple dashboard warning lights appear simultaneously'
    ],
    whatIncludes: [
      'Alternator testing and replacement',
      'Starter motor repair and replacement',
      'Parasitic draw testing (finding battery drains)',
      'Wiring harness repair and loom replacement',
      'Sensor testing (O2 sensors, MAF sensors, ABS sensors)',
      'Fuse box and relay troubleshooting'
    ],
    ourApproach: 'Electrical issues can be frustrating. We take a methodical approach, tracing circuits using multimeters and oscilloscopes rather than randomly replacing expensive electronic modules hoping to fix the problem.',
    whyMatters: 'Electrical faults can leave you stranded, disable critical safety systems (like ABS or airbags), or even pose a fire risk if wiring shorts out. Accurate electrical diagnosis is vital for modern vehicle reliability.'
  },
  'car-diagnostics': {
    slug: 'car-diagnostics',
    introduction: 'When a warning light comes on, it means your vehicle\'s On-Board Diagnostics (OBD) system has detected a fault. We have the scanning equipment and the knowledge to interpret these codes and find the real problem.',
    whenNeeded: [
      'Check Engine Light is on',
      'ABS, Airbag (SRS), or Traction Control lights are on',
      'The car enters "Limp Mode" (reduced power)',
      'Transmission warning lights appear',
      'Experiencing intermittent drivability issues with no obvious mechanical cause'
    ],
    whatIncludes: [
      'Full system OBD2 code scan and analysis',
      'Live data stream monitoring while driving',
      'Actuation tests of specific components via the scan tool',
      'Emissions system testing (EGR, Catalytic Converter)',
      'Resetting service lights and recalibrating sensors'
    ],
    ourApproach: 'A fault code is just a clue, not the final answer. For example, a code for an oxygen sensor might actually be caused by a vacuum leak. We use the code as a starting point for physical troubleshooting.',
    whyMatters: 'Guessing what a warning light means can lead to replacing perfectly good parts. Professional diagnostics save you time and money by accurately identifying the failing component on the first try.'
  }
};

export const getServiceDetail = (slug: string) => {
  return serviceDetails[slug];
};
