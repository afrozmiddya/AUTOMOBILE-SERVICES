import { Star } from 'lucide-react';
import { reviews } from '../../data/reviews';

export const ReviewsSection = () => {
  if (reviews.length === 0) {
    // Hidden in production until real reviews are provided
    return null;
  }

  return (
    <section className="section-padding bg-surface-elevated">
      <div className="container-default text-center">
        <h2 className="heading-section mb-12">What Our Customers Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <div key={review.id} className="bg-background p-8 rounded-2xl border border-border-subtle text-left">
              <div className="flex gap-1 mb-4 text-primary">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    fill={i < review.rating ? "currentColor" : "none"}
                    className={i < review.rating ? "text-primary" : "text-border-strong"}
                  />
                ))}
              </div>
              <p className="text-text-main italic mb-6 leading-relaxed">"{review.content}"</p>
              <div className="mt-auto">
                <p className="font-heading font-semibold text-text-main">{review.author}</p>
                <p className="text-xs text-text-secondary mt-1">{review.source} Review {review.date && `• ${review.date}`}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
