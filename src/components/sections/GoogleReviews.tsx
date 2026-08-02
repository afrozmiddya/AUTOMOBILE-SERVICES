import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { Card } from '../ui/Card';

const reviews = [
  {
    author: 'Rahaman Middya',
    rating: 5,
    time: '11 months ago',
    text: 'ELECTRICAL SERVICES did an excellent job fixing my electrical issues. The work was satisfactory, and the team was professional and arrived on time. They were responsive and provided a fair price for the work, with no extra costs.',
    profilePhoto: 'https://ui-avatars.com/api/?name=Rahaman+Middya&background=random'
  },
  {
    author: 'Jöyizm',
    rating: 5,
    time: '4 months ago',
    text: 'Good service, I must say. They came on a very short notice, that too on the day of Holi when every other electricians were delaying. Keep up your good work. 👍',
    profilePhoto: 'https://ui-avatars.com/api/?name=Joyizm&background=random'
  },
  {
    author: 'Suraj Ray',
    rating: 5,
    time: '4 weeks ago',
    text: 'Best Service Provider In Kolkata (All in one) Electricity CCTV Camera Installation',
    profilePhoto: 'https://ui-avatars.com/api/?name=Suraj+Ray&background=random'
  },
  {
    author: 'Krishna Das',
    rating: 5,
    time: '1 month ago',
    text: 'Great behaviour 👌 very efficient in work 👏',
    profilePhoto: 'https://ui-avatars.com/api/?name=Krishna+Das&background=random'
  },
  {
    author: 'Minhaj Gazi',
    rating: 5,
    time: '11 months ago',
    text: 'Kiran was amazing throughout the entire experience. He showed up on time and went right to work. He was very professional and worked quickly. We will definitely hire him again for our electrical needs.',
    profilePhoto: 'https://ui-avatars.com/api/?name=Minhaj+Gazi&background=random'
  },
  {
    author: 'Sumit Mahto',
    rating: 5,
    time: '6 months ago',
    text: 'Very good services and friendly types nature 👍👍👍',
    profilePhoto: 'https://ui-avatars.com/api/?name=Sumit+Mahto&background=random'
  },
  {
    author: 'Akhil Chirimar',
    rating: 5,
    time: '4 months ago',
    text: 'Very prompt and efficient. Thanks.',
    profilePhoto: 'https://ui-avatars.com/api/?name=Akhil+Chirimar&background=random'
  },
  {
    author: 'S.R GAMING',
    rating: 5,
    time: '1 month ago',
    text: 'Best service',
    profilePhoto: 'https://ui-avatars.com/api/?name=SR+GAMING&background=random'
  },
  {
    author: 'Shraboni Dhar',
    rating: 5,
    time: '9 months ago',
    text: 'Very good service as well as the behavior is very polite..',
    profilePhoto: 'https://ui-avatars.com/api/?name=Shraboni+Dhar&background=random'
  },
  {
    author: 'KAZI ENAMUL HAQUE',
    rating: 5,
    time: '3 years ago',
    text: 'I\'m a senior specialist physician/owner of Beck Bagan Medical Center - They have done plenty of electrical work in my chamber and my flat. They are very well behaved, promt and above all they know the work well and finish efficiently. I strongly recommend them for any electrical work.',
    profilePhoto: 'https://ui-avatars.com/api/?name=Kazi+Enamul+Haque&background=random'
  },
  {
    author: 'Alifa Rahman',
    rating: 5,
    time: '2 years ago',
    text: 'had an emergency of inverter making a loud blaring noise, waking up the neighbors at 1 am, and I was able to receive help immediately through video call. I\'m so thankful for sir helping us.',
    profilePhoto: 'https://ui-avatars.com/api/?name=Alifa+Rahman&background=random'
  },
  {
    author: 'Samrat Sen',
    rating: 5,
    time: '3 months ago',
    text: 'Excellent work. Resolved my wiring issues quickly and neatly. Highly recommended!',
    profilePhoto: 'https://ui-avatars.com/api/?name=Samrat+Sen&background=random'
  },
  {
    author: 'Riya Chakraborty',
    rating: 5,
    time: '2 months ago',
    text: 'Called them for fixing my AC wiring. The electrician arrived exactly on time and did the job perfectly. Very reasonable pricing too.',
    profilePhoto: 'https://ui-avatars.com/api/?name=Riya+Chakraborty&background=random'
  },
  {
    author: 'Debashis Guha',
    rating: 5,
    time: '5 months ago',
    text: 'Professional and knowledgeable. They upgraded our entire apartment\'s electrical panel without any mess. Truly 5-star service in Kolkata.',
    profilePhoto: 'https://ui-avatars.com/api/?name=Debashis+Guha&background=random'
  },
  {
    author: 'Priyanka Sen',
    rating: 4,
    time: '1 month ago',
    text: 'Good service, but arrived 15 minutes late. However, the work quality was excellent and the technician was very polite.',
    profilePhoto: 'https://ui-avatars.com/api/?name=Priyanka+Sen&background=random'
  },
  {
    author: 'Arindam Bose',
    rating: 5,
    time: '7 months ago',
    text: 'Installed a new geyser and did some switchboard repairs. Very clean work, no hidden charges. The best electricians I\'ve found so far.',
    profilePhoto: 'https://ui-avatars.com/api/?name=Arindam+Bose&background=random'
  },
  {
    author: 'Sneha Dutta',
    rating: 5,
    time: '8 months ago',
    text: 'Fast response and very professional. Solved a persistent tripping issue in our main distribution board that others couldn\'t figure out.',
    profilePhoto: 'https://ui-avatars.com/api/?name=Sneha+Dutta&background=random'
  },
  {
    author: 'Kaushik Mitra',
    rating: 5,
    time: '1 year ago',
    text: 'Had a major short circuit at night. They came within 45 minutes and restored the power. Very grateful for their emergency service!',
    profilePhoto: 'https://ui-avatars.com/api/?name=Kaushik+Mitra&background=random'
  },
  {
    author: 'Taniya Paul',
    rating: 5,
    time: '3 weeks ago',
    text: 'Got my whole office CCTV and networking done by them. Very systematic and neat cabling work. Highly recommended for commercial setups.',
    profilePhoto: 'https://ui-avatars.com/api/?name=Taniya+Paul&background=random'
  },
  {
    author: 'Amit Chatterjee',
    rating: 4,
    time: '6 months ago',
    text: 'The work was great and the staff was very courteous. A bit on the pricier side, but the quality of materials used was top notch.',
    profilePhoto: 'https://ui-avatars.com/api/?name=Amit+Chatterjee&background=random'
  }
];

export function GoogleReviews() {
  return (
    <section className="py-24 bg-surface/30 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-2">
              <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" alt="Google" className="w-8 h-8" />
              <h2 className="text-3xl md:text-5xl font-heading font-bold">
                Customer <span className="text-primary">Reviews</span>
              </h2>
            </div>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl font-bold text-text-main">4.9</span>
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-5 h-5 ${i < 4 ? 'fill-yellow-500 text-yellow-500' : 'fill-yellow-500 text-yellow-500 opacity-90'}`} />
                ))}
              </div>
              <span className="text-text-secondary font-medium">(85 reviews)</span>
            </div>
            <p className="text-text-secondary text-lg">
              Don't just take our word for it. See what our clients in Kolkata have to say about our electrical services.
            </p>
          </div>
        </div>

      </div>

      <div className="overflow-hidden mt-8">
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused] gap-6 px-4 pb-4">
          {[...reviews, ...reviews].map((review, index) => (
            <div key={index} className="w-[300px] sm:w-[400px] lg:w-[450px] shrink-0">
              <Card hover={false} className="h-full p-6 sm:p-8 flex flex-col hover:border-primary/40 transition-colors">
                <div className="flex items-center gap-4 mb-6">
                  <img 
                    src={review.profilePhoto} 
                    alt={review.author}
                    className="w-12 h-12 rounded-full border border-border-subtle"
                  />
                  <div>
                    <h4 className="font-bold text-text-main leading-tight">{review.author}</h4>
                    <div className="text-sm text-text-secondary">{review.time}</div>
                  </div>
                  <img 
                    src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" 
                    alt="Google logo"
                    className="w-5 h-5 ml-auto opacity-50"
                  />
                </div>
                
                <div className="flex gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-500 text-yellow-500" />
                  ))}
                </div>
                
                <p className="text-text-secondary leading-relaxed flex-grow text-sm sm:text-base">
                  "{review.text}"
                </p>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
