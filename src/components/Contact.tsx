import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Phone, Mail, MapPin, Send, Instagram, Facebook } from "lucide-react";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", business: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <section id="contact" className="py-28 bg-brand-light relative overflow-hidden">
      <div className="absolute inset-0 dot-pattern opacity-40" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-green/10 text-brand-green text-xs font-semibold uppercase tracking-wider mb-6">
              <Send size={12} />
              Get In Touch
            </span>
            <h2 className="text-4xl md:text-5xl font-heading text-brand-dark mb-5 leading-tight">
              Let's Build Something That Actually{" "}
              <span className="text-gradient-mixed">Grows Your Business</span>
            </h2>
            <p className="text-muted-foreground mb-10 leading-relaxed text-lg">
              Whether you're launching a new brand or scaling an existing one, we'd love to hear from you. Book a free strategy call or drop us a message below.
            </p>

            <div className="space-y-5">
              {[
                { icon: Phone, label: "Phone", value: "0201008993 | 0558800904" },
                { icon: Mail, label: "Email", value: "hello@360marketing.com" },
                { icon: MapPin, label: "Location", value: "Accra, Ghana" },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-4 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-green/15 to-brand-green/5 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <item.icon size={20} className="text-brand-green" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">{item.label}</p>
                    <p className="font-semibold text-brand-dark">{item.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="flex items-center gap-3 mt-10">
              {[
                { name: "Instagram", icon: Instagram },
                { name: "Facebook", icon: Facebook },
                { name: "TikTok", icon: null },
                { name: "LinkedIn", icon: null },
              ].map((social) => (
                <a
                  key={social.name}
                  href="#"
                  className="w-10 h-10 rounded-full bg-brand-dark/5 border border-border flex items-center justify-center text-muted-foreground hover:text-brand-green hover:border-brand-green/30 hover:bg-brand-green/5 transition-all duration-300"
                  title={social.name}
                >
                  <span className="text-xs font-bold">{social.name[0]}</span>
                </a>
              ))}
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.6 }}
            onSubmit={handleSubmit}
            className="bg-card rounded-3xl p-9 border border-border hover:border-brand-green/10 transition-colors shadow-xl shadow-brand-dark/5 space-y-5"
          >
            {[
              { label: "Full Name", name: "name", type: "text", placeholder: "Your full name" },
              { label: "Email", name: "email", type: "email", placeholder: "you@company.com" },
              { label: "Phone", name: "phone", type: "tel", placeholder: "Your phone number" },
            ].map((field) => (
              <div key={field.name}>
                <label className="block text-sm font-semibold text-brand-dark mb-2">{field.label}</label>
                <input
                  type={field.type}
                  name={field.name}
                  value={form[field.name as keyof typeof form]}
                  onChange={handleChange}
                  className="w-full px-4 py-3.5 rounded-xl bg-brand-light/80 border border-border text-brand-dark text-sm focus:outline-none focus:ring-2 focus:ring-brand-green/40 focus:border-brand-green/40 transition-all"
                  placeholder={field.placeholder}
                  required={field.name !== "phone"}
                />
              </div>
            ))}
            <div>
              <label className="block text-sm font-semibold text-brand-dark mb-2">Business Type</label>
              <select
                name="business"
                value={form.business}
                onChange={handleChange}
                className="w-full px-4 py-3.5 rounded-xl bg-brand-light/80 border border-border text-brand-dark text-sm focus:outline-none focus:ring-2 focus:ring-brand-green/40 focus:border-brand-green/40 transition-all"
              >
                <option value="">Select your industry</option>
                <option value="fmcg">FMCG</option>
                <option value="ecommerce">E-Commerce</option>
                <option value="hospitality">Hospitality</option>
                <option value="logistics">Logistics</option>
                <option value="tech">Technology</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-brand-dark mb-2">Message</label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={4}
                className="w-full px-4 py-3.5 rounded-xl bg-brand-light/80 border border-border text-brand-dark text-sm focus:outline-none focus:ring-2 focus:ring-brand-green/40 focus:border-brand-green/40 transition-all resize-none"
                placeholder="Tell us about your business and goals..."
                required
              />
            </div>
            <Button variant="cta" size="lg" className="w-full" type="submit">
              <Send size={16} />
              Send Message
            </Button>
            <p className="text-xs text-muted-foreground text-center">We typically respond within 24 hours.</p>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
