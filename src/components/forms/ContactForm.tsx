import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Loader2, CheckCircle2 } from 'lucide-react';
import { getActiveServices } from '../../data/services';

const contactSchema = z.object({
  fullName: z.string().min(2, 'Name must be at least 2 characters'),
  phone: z.string().min(10, 'Please enter a valid phone number'),
  email: z.string().email('Please enter a valid email address').optional().or(z.literal('')),
  serviceRequired: z.string().min(1, 'Please select a service'),
  vehicleMakeModel: z.string().optional(),
  issueDescription: z.string().min(10, 'Please provide more details about the issue'),
  preferredContact: z.enum(['phone', 'whatsapp', 'email']),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export const ContactForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormValues) => {
    setIsSubmitting(true);
    
    try {
      const formData = new FormData();
      formData.append("access_key", "db1b3063-eeb0-4620-a788-f4994524c101");
      formData.append("name", data.fullName);
      formData.append("phone", data.phone);
      if (data.email) formData.append("email", data.email);
      formData.append("service_required", data.serviceRequired);
      if (data.vehicleMakeModel) formData.append("vehicle_make_model", data.vehicleMakeModel);
      formData.append("issue_description", data.issueDescription);
      formData.append("preferred_contact", data.preferredContact);

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const result = await response.json();
      
      if (result.success) {
        setIsSuccess(true);
        reset();
        // Reset success state after 5 seconds
        setTimeout(() => setIsSuccess(false), 5000);
      } else {
        console.error("Form submission failed:", result);
        alert("Something went wrong. Please try calling us instead.");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("Something went wrong. Please try calling us instead.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="bg-surface border border-border-subtle rounded-3xl p-8 md:p-10 flex flex-col items-center justify-center text-center min-h-[400px]">
        <div className="w-16 h-16 bg-success/20 rounded-full flex items-center justify-center mb-6">
          <CheckCircle2 size={32} className="text-success" />
        </div>
        <h3 className="font-heading font-bold text-2xl text-text-main mb-4">Request Received.</h3>
        <p className="text-text-secondary leading-relaxed mb-8">
          Thanks for reaching out. We've received your service enquiry and will contact you shortly to discuss the next step.
        </p>
        <button 
          onClick={() => setIsSuccess(false)}
          className="text-primary font-medium hover:text-primary-hover transition-colors"
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <div className="bg-surface border border-border-subtle rounded-3xl p-6 md:p-10">
      <h3 className="font-heading font-bold text-2xl text-text-main mb-2">Request a Free Estimate</h3>
      <p className="text-text-secondary mb-8">Tell us about your vehicle and we'll get back to you with an estimate.</p>
      
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="fullName" className="text-sm font-medium text-text-main">Full Name *</label>
            <input
              {...register('fullName')}
              id="fullName"
              type="text"
              className="bg-background border border-border-strong rounded-xl px-4 py-3 text-text-main focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              placeholder="Your name"
            />
            {errors.fullName && <span className="text-error text-xs">{errors.fullName.message}</span>}
          </div>
          
          <div className="flex flex-col gap-1.5">
            <label htmlFor="phone" className="text-sm font-medium text-text-main">Phone Number *</label>
            <input
              {...register('phone')}
              id="phone"
              type="tel"
              className="bg-background border border-border-strong rounded-xl px-4 py-3 text-text-main focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              placeholder="Your phone number"
            />
            {errors.phone && <span className="text-error text-xs">{errors.phone.message}</span>}
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="text-sm font-medium text-text-main">Email Address (Optional)</label>
          <input
            {...register('email')}
            id="email"
            type="email"
            className="bg-background border border-border-strong rounded-xl px-4 py-3 text-text-main focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
            placeholder="Your email address"
          />
          {errors.email && <span className="text-error text-xs">{errors.email.message}</span>}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="serviceRequired" className="text-sm font-medium text-text-main">Service Required *</label>
            <select
              {...register('serviceRequired')}
              id="serviceRequired"
              className="bg-background border border-border-strong rounded-xl px-4 py-3 text-text-main focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all appearance-none"
            >
              <option value="">Select a service...</option>
              {getActiveServices().map(service => (
                <option key={service.id} value={service.id}>{service.name}</option>
              ))}
              <option value="other">Other / Unsure</option>
            </select>
            {errors.serviceRequired && <span className="text-error text-xs">{errors.serviceRequired.message}</span>}
          </div>
          
          <div className="flex flex-col gap-1.5">
            <label htmlFor="vehicleMakeModel" className="text-sm font-medium text-text-main">Vehicle Make & Model</label>
            <input
              {...register('vehicleMakeModel')}
              id="vehicleMakeModel"
              type="text"
              className="bg-background border border-border-strong rounded-xl px-4 py-3 text-text-main focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              placeholder="e.g. Maruti Suzuki Swift"
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="issueDescription" className="text-sm font-medium text-text-main">Describe Your Issue *</label>
          <textarea
            {...register('issueDescription')}
            id="issueDescription"
            rows={4}
            className="bg-background border border-border-strong rounded-xl px-4 py-3 text-text-main focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none"
            placeholder="Please describe what's wrong with the vehicle..."
          />
          {errors.issueDescription && <span className="text-error text-xs">{errors.issueDescription.message}</span>}
        </div>
        
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-text-main">Preferred Contact Method</label>
          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="radio" value="phone" {...register('preferredContact')} className="accent-primary w-4 h-4" />
              <span className="text-sm text-text-secondary">Phone</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="radio" value="whatsapp" {...register('preferredContact')} className="accent-primary w-4 h-4" />
              <span className="text-sm text-text-secondary">WhatsApp</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="radio" value="email" {...register('preferredContact')} className="accent-primary w-4 h-4" />
              <span className="text-sm text-text-secondary">Email</span>
            </label>
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-4 bg-primary hover:bg-primary-hover text-white px-8 py-4 rounded-xl font-medium transition-colors flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              <span>Sending Request...</span>
            </>
          ) : (
            <span>Send Service Request</span>
          )}
        </button>
        <p className="text-xs text-text-muted text-center mt-2">
          By submitting this form, you agree to our privacy policy. Your details are safe.
        </p>
      </form>
    </div>
  );
};
