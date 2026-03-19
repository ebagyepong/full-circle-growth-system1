import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

const CtaBanner = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Rich gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-dark via-brand-navy to-brand-dark" />
      <div className="absolute inset-0 bg-gradient-to-r from-brand-green/10 via-brand-gold/5 to-brand-purple/10" />
      <div className="absolute inset-0 grid-pattern" />
      
      {/* Floating orbs */}
      <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] rounded-full bg-brand-green/15 blur-[100px] animate-orb pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[250px] h-[250px] rounded-full bg-brand-gold/10 blur-[80px] animate-orb-reverse pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-gold/10 text-brand-gold text-xs font-semibold uppercase tracking-wider mb-8">
            <Sparkles size={12} />
            Let's Start
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading text-brand-light mb-6 leading-tight max-w-3xl mx-auto">
            Ready to Stop Guessing and{" "}
            <span className="text-gradient-mixed">Start Growing?</span>
          </h2>
          <p className="text-brand-light/45 max-w-xl mx-auto mb-10 text-lg">
            Book a free 30-minute strategy call and let's map out your full-circle marketing system.
          </p>
          <a href="#contact">
            <Button variant="ctaWhite" size="xl" className="text-base">
              Book Your Free Strategy Call
              <ArrowRight size={18} />
            </Button>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default CtaBanner;
