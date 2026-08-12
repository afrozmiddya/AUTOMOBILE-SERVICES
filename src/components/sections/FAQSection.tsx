import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { faqs } from '../../data/faq';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="section-padding bg-background">
      <div className="container-default max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="heading-section mb-4">Frequently Asked Questions</h2>
          <p className="text-lg text-text-secondary">
            Find answers to common questions about our services and appointments.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {faqs.map((faq, index) => (
            <div 
              key={faq.id} 
              className={twMerge(
                "border rounded-2xl overflow-hidden transition-colors duration-300",
                openIndex === index ? "bg-surface border-border-strong" : "bg-transparent border-border-subtle hover:border-border-strong"
              )}
            >
              <button
                className="w-full flex items-center justify-between p-6 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                onClick={() => toggleFaq(index)}
                aria-expanded={openIndex === index}
              >
                <span className="font-heading font-medium text-lg text-text-main pr-8">
                  {faq.question}
                </span>
                <ChevronDown 
                  size={24} 
                  className={twMerge(
                    "text-text-secondary transition-transform duration-300 shrink-0",
                    openIndex === index ? "rotate-180 text-primary" : ""
                  )} 
                />
              </button>
              <div 
                className={twMerge(
                  "grid transition-all duration-300 ease-in-out",
                  openIndex === index ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                )}
              >
                <div className="overflow-hidden">
                  <div className="p-6 pt-0 text-text-secondary leading-relaxed">
                    {faq.answer}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
