import { motion } from "framer-motion";
import { useState } from "react";
import emailjs from "@emailjs/browser";
import { toast } from "sonner";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

const GITHUB_URL = "https://github.com/Jayachandrasai11";
const LINKEDIN_URL = "https://www.linkedin.com/in/sai-fullstackdeveloper";

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || "";
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "";
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

const GitHubIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
  </svg>
);

const LinkedInIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

const SendIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
  </svg>
);

const CheckCircleIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
);

const ContactSection = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormValues) => {
    setIsSubmitting(true);
    
    try {
      const templateParams = {
        to_name: "Chandra",
        from_name: data.name,
        from_email: data.email,
        message: data.message,
      };

      await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY);
      
      setIsSuccess(true);
      toast.success("Message sent successfully!", {
        description: "I'll get back to you soon.",
      });
      reset();
      setTimeout(() => setIsSuccess(false), 5000);
    } catch (err) {
      console.error("EmailJS Error:", err);
      toast.error("Failed to send message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 px-6 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 -left-32 w-64 h-64 bg-primary/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 -right-32 w-64 h-64 bg-secondary/20 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="font-mono text-xs text-primary mb-2">06 // CONTACT</p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold mb-4">
            Let's <span className="text-gradient-cyan">Build Something Together</span>
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Have a project idea or collaboration opportunity? I'd love to hear from you and bring your vision to life.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="glass-card p-6 md:p-8 rounded-2xl relative overflow-hidden"
        >
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 relative z-10">
            <div>
              <input
                {...register("name")}
                placeholder="Your Name"
                disabled={isSubmitting}
                className={`w-full px-4 py-3.5 rounded-xl bg-muted/50 border text-foreground placeholder:text-muted-foreground/50 font-mono text-sm focus:outline-none transition-all duration-300 ${
                  errors.name ? "border-destructive" : "border-border focus:border-primary/50"
                }`}
              />
              {errors.name && (
                <p className="text-destructive text-xs mt-1.5 font-mono">{errors.name.message}</p>
              )}
            </div>

            <div>
              <input
                {...register("email")}
                placeholder="Your Email"
                disabled={isSubmitting}
                className={`w-full px-4 py-3.5 rounded-xl bg-muted/50 border text-foreground placeholder:text-muted-foreground/50 font-mono text-sm focus:outline-none transition-all duration-300 ${
                  errors.email ? "border-destructive" : "border-border focus:border-primary/50"
                }`}
              />
              {errors.email && (
                <p className="text-destructive text-xs mt-1.5 font-mono">{errors.email.message}</p>
              )}
            </div>

            <div>
              <textarea
                {...register("message")}
                placeholder="Your Message"
                rows={5}
                disabled={isSubmitting}
                className={`w-full px-4 py-3.5 rounded-xl bg-muted/50 border text-foreground placeholder:text-muted-foreground/50 font-mono text-sm focus:outline-none transition-all duration-300 resize-none ${
                  errors.message ? "border-destructive" : "border-border focus:border-primary/50"
                }`}
              />
              {errors.message && (
                <p className="text-destructive text-xs mt-1.5 font-mono">{errors.message.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting || isSuccess}
              className={`w-full px-6 py-3.5 rounded-xl font-heading font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed ${
                isSuccess ? "bg-green-600" : "bg-primary hover:shadow-[0_0_30px_hsl(var(--primary)/0.4)]"
              } text-primary-foreground`}
            >
              {isSubmitting ? "Sending..." : isSuccess ? <><CheckCircleIcon /> Message Sent!</> : <><SendIcon /> Send Message</>}
            </button>
          </form>
        </motion.div>

        <div className="flex justify-center gap-4 mt-8">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-muted/30 border border-border hover:border-primary/50 transition-all text-sm font-mono text-muted-foreground hover:text-foreground"
          >
            <GitHubIcon className="w-4 h-4" /> GitHub
          </a>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-muted/30 border border-border hover:border-primary/50 transition-all text-sm font-mono text-muted-foreground hover:text-foreground"
          >
            <LinkedInIcon className="w-4 h-4" /> LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;