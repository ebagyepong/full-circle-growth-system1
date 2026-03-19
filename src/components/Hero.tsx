import { Button } from "@/components/ui/button";
import { ArrowDown, Zap, TrendingUp, BarChart3 } from "lucide-react";
import { motion } from "framer-motion";

const stats = [
  { value: "150%", label: "Avg. Lead Growth", icon: TrendingUp },
  { value: "50+", label: "Brands Scaled", icon: BarChart3 },
  { value: "98%", label: "Client Retention", icon: Zap },
];

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-brand-dark overflow-hidden pt-16 grid-pattern">
      {/* Multi-color orbs */}
      <div className="absolute top-1/4 left-1/3 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-brand-green/25 to-transparent blur-[150px] animate-orb pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-gradient-to-br from-brand-gold/15 to-brand-purple/10 blur-[120px] animate-orb-reverse pointer-events-none" />
      <div className="absolute top-1/2 left-1/4 w-[300px] h-[300px] rounded-full bg-brand-purple/10 blur-[100px] animate-orb-reverse pointer-events-none" />

      {/* Decorative lines */}
      <div className="absolute top-0 left-1/2 w-px h-40 bg-gradient-to-b from-transparent via-brand-green/20 to-transparent" />
      <div className="absolute bottom-0 right-1/3 w-px h-32 bg-gradient-to-t from-transparent via-brand-gold/20 to-transparent" />

      <div className="container mx-auto px-4 relative z-10 text-center max-w-5xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border text-sm font-semibold mb-8 gradient-border bg-brand-dark/80 text-brand-green">
            <Zap size={14} className="text-brand-gold" />
            Full-Circle Marketing Agency
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold text-brand-light leading-[1.05] mb-8 tracking-tight"
        >
          Stop Running Campaigns.{" "}
          <span className="text-gradient-mixed">Start Building Systems.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-lg md:text-xl text-brand-light/50 max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          We build complete, data-driven marketing systems that connect strategy, execution, and results — so your brand grows with clarity and purpose.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20"
        >
          <a href="#contact">
            <Button variant="cta" size="xl">
              Book a Free Strategy Call
              <ArrowDown size={16} className="ml-1 rotate-[-90deg]" />
            </Button>
          </a>
          <a href="#services">
            <Button variant="ctaOutline" size="xl">View Our Services</Button>
          </a>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="grid grid-cols-3 gap-4 max-w-2xl mx-auto mb-16"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 + i * 0.1 }}
              className="text-center p-4 rounded-2xl glass-card"
            >
              <stat.icon size={18} className="text-brand-gold mx-auto mb-2" />
              <div className="text-2xl md:text-3xl font-heading font-bold text-gradient-green">{stat.value}</div>
              <div className="text-xs text-brand-light/40 mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.9 }}
        >
          <p className="text-xs text-brand-light/30 mb-4 uppercase tracking-widest">
            Trusted by brands across FMCG, Hospitality, Logistics & E-Commerce
          </p>
          <div className="flex items-center justify-center gap-6 flex-wrap">
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="w-20 h-7 rounded-md bg-brand-light/5 border border-brand-light/10"
              />
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.1 }}
          className="mt-12"
        >
          <a href="#about" className="inline-block text-brand-light/20 hover:text-brand-green transition-colors animate-bounce">
            <ArrowDown size={24} />
          </a>
        </motion.div>
      </div>

      {/* Bottom gradient line */}
      <div className="absolute bottom-0 left-0 right-0 section-divider" />
    </section>
  );
};

export default Hero;
