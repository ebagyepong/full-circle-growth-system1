import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Share2, Mail, MessageSquare, Compass,
  Megaphone, Users, Rocket, ArrowRight, Sparkles
} from "lucide-react";

const digitalServices = [
  { icon: Share2, title: "Social Media Management", desc: "Strategic content creation and community management across platforms. We build your presence with purpose, not just posts.", color: "text-brand-green", bg: "from-brand-green/20 to-brand-green/5" },
  { icon: Mail, title: "Email Marketing", desc: "Automated email sequences and campaigns that nurture leads and convert. Data-backed subject lines, segmentation, and timing.", color: "text-brand-gold", bg: "from-brand-gold/20 to-brand-gold/5" },
  { icon: MessageSquare, title: "Bulk SMS Marketing", desc: "Targeted SMS campaigns that reach your audience instantly. High open rates, trackable results, and compliant messaging.", color: "text-brand-purple", bg: "from-brand-purple/20 to-brand-purple/5" },
  { icon: Compass, title: "Brand Strategy & Positioning", desc: "Define your market position and build a brand that resonates. From messaging frameworks to competitive positioning.", color: "text-brand-green", bg: "from-brand-green/20 to-brand-green/5" },
];

const activationServices = [
  { icon: Megaphone, title: "Brand Activations", desc: "On-ground activations that create real brand experiences. Sampling, pop-ups, and experiential marketing that converts.", color: "text-brand-gold", bg: "from-brand-gold/20 to-brand-gold/5" },
  { icon: Users, title: "Direct Sales & Field Marketing", desc: "Trained field teams that represent your brand with precision. Route planning, reporting, and performance tracking built in.", color: "text-brand-purple", bg: "from-brand-purple/20 to-brand-purple/5" },
  { icon: Rocket, title: "Go-To-Market Support", desc: "End-to-end launch support from strategy to execution. Market entry, distribution mapping, and launch campaign management.", color: "text-brand-green", bg: "from-brand-green/20 to-brand-green/5" },
];

const tabs = [
  { id: "digital", label: "Digital Marketing", services: digitalServices },
  { id: "activation", label: "Sales & Activation", services: activationServices },
];

const Services = () => {
  const [activeTab, setActiveTab] = useState("digital");
  const active = tabs.find((t) => t.id === activeTab)!;

  return (
    <section id="services" className="py-28 bg-brand-dark relative overflow-hidden grid-pattern">
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] rounded-full bg-brand-purple/5 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] rounded-full bg-brand-gold/5 blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-gold/10 text-brand-gold text-xs font-semibold uppercase tracking-wider mb-6">
            <Sparkles size={12} />
            What We Do
          </span>
          <h2 className="text-4xl md:text-5xl font-heading text-brand-light mb-4">
            Our <span className="text-gradient-mixed">Services</span>
          </h2>
          <p className="text-brand-light/40 max-w-xl mx-auto text-lg">
            Full-circle solutions designed to grow your brand from every angle.
          </p>
        </motion.div>

        <div className="flex justify-center mb-14">
          <div className="inline-flex rounded-full p-1.5 bg-brand-navy/80 border border-brand-light/5">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-7 py-3 rounded-full text-sm font-semibold transition-all duration-300 ${
                  activeTab === tab.id
                    ? "bg-gradient-to-r from-brand-green to-brand-lime text-brand-dark shadow-lg"
                    : "text-brand-light/50 hover:text-brand-light"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto"
          >
            {active.services.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.1 }}
                className="group glass-card glass-card-hover rounded-2xl p-7 transition-all duration-500 cursor-default"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${s.bg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                  <s.icon size={22} className={s.color} />
                </div>
                <h3 className="font-heading text-brand-light font-bold text-lg mb-3">{s.title}</h3>
                <p className="text-brand-light/45 text-sm leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 rounded-3xl p-10 text-center max-w-2xl mx-auto relative overflow-hidden gradient-border bg-brand-navy/60 backdrop-blur-sm"
        >
          <h3 className="font-heading text-2xl text-brand-light mb-3">Not sure which service fits?</h3>
          <p className="text-brand-light/45 mb-8 text-lg">Let us help you find the right mix for your business.</p>
          <a href="#contact">
            <Button variant="cta" size="lg">
              Let's Talk
              <ArrowRight size={16} />
            </Button>
          </a>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 section-divider" />
    </section>
  );
};

export default Services;
