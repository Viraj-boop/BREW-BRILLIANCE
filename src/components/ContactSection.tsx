import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin, Phone, Clock, Send } from "lucide-react";

const ContactSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-card" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label mb-4">Find Us</p>
          <h2 className="section-heading text-foreground">Visit Balance Brew</h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Map + Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="rounded-3xl overflow-hidden mb-8 aspect-video">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d242117.68075795922!2d73.72287805!3d18.524564100000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bf2e67461101%3A0x828d43bf9d9ee343!2sPune%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Balance Brew Cafe Location"
              />
            </div>

            <div className="grid sm:grid-cols-3 gap-6">
              {[
                { icon: MapPin, title: "Address", text: "123 FC Road, Deccan\nPune, Maharashtra 411004" },
                { icon: Phone, title: "Phone", text: "+91 98765 43210\nhello@balancebrew.in" },
                { icon: Clock, title: "Hours", text: "Mon–Fri: 7AM – 10PM\nWeekends: 8AM – 11PM" },
              ].map((item) => (
                <div key={item.title} className="flex gap-3">
                  <item.icon className="w-5 h-5 text-primary shrink-0 mt-1" strokeWidth={1.5} />
                  <div>
                    <p className="font-display font-semibold text-foreground text-sm">{item.title}</p>
                    <p className="text-sm text-muted-foreground whitespace-pre-line mt-1">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <form onSubmit={handleSubmit} className="surface-card p-8 md:p-10 space-y-5">
              <h3 className="font-display text-xl font-semibold text-foreground mb-2">Get in Touch</h3>
              <p className="body-text text-sm mb-6">Have a question or want to book a space? Drop us a message.</p>

              {["Name", "Email"].map((field) => (
                <div key={field}>
                  <label className="text-sm text-muted-foreground mb-1.5 block">{field}</label>
                  <input
                    type={field === "Email" ? "email" : "text"}
                    required
                    className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-150 text-sm"
                    placeholder={`Your ${field.toLowerCase()}`}
                  />
                </div>
              ))}
              <div>
                <label className="text-sm text-muted-foreground mb-1.5 block">Message</label>
                <textarea
                  required
                  rows={4}
                  className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-150 text-sm resize-none"
                  placeholder="Tell us what's on your mind..."
                />
              </div>

              <button
                type="submit"
                className="shimmer-btn w-full bg-primary text-primary-foreground py-3.5 rounded-xl font-medium flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform duration-200"
              >
                {submitted ? "Message Sent! ☕" : (
                  <>
                    Send Message
                    <Send size={16} />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
