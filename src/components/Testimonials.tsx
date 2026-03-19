import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    text: "360 Marketing completely transformed how we approach our brand. They didn't just run ads — they built a system that consistently delivers results. Our lead generation increased by 150% in the first quarter.",
    name: "Kwame Mensah",
    industry: "FMCG Brand Owner",
    accent: "brand-green",
  },
  {
    text: "Working with 360 felt like having a full marketing department on call. From strategy to execution, everything was seamless. They understand data and know how to use it to drive real growth.",
    name: "Abena Osei",
    industry: "E-Commerce Founder",
    accent: "brand-gold",
  },
  {
    text: "We tried multiple agencies before finding 360 Marketing. The difference? They actually measure everything and adjust in real time. Our ROI on digital campaigns has never been higher.",
    name: "Daniel Adjei",
    industry: "Hospitality Director",
    accent: "brand-purple",
  },
];

const Testimonials = () => {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));

  return (
    <section className="py-28 bg-brand-dark relative overflow-hidden grid-pattern">
      <div className="absolute top-1/4 left-1/3 w-[400px] h-[400px] rounded-full bg-brand-gold/5 blur-[120px] pointer-events-none" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-gold/10 text-brand-gold text-xs font-semibold uppercase tracking-wider mb-6">
            Testimonials
          </span>
          <h2 className="text-4xl md:text-5xl font-heading text-brand-light mb-4">
            What Our Clients <span className="text-gradient-gold">Say</span>
          </h2>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <div className="relative">
            <motion.div
              key={current}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className="glass-card rounded-3xl p-10 md:p-14 text-center relative overflow-hidden"
            >
              {/* Decorative gradient */}
              <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-32 h-1 rounded-full bg-gradient-to-r from-${testimonials[current].accent} to-brand-gold`} />
              
              <Quote size={48} className="text-brand-green/30 mx-auto mb-8" />
              <p className="text-brand-light/75 text-lg md:text-xl leading-relaxed mb-10">
                "{testimonials[current].text}"
              </p>
              <div className="flex items-center justify-center gap-1 mb-5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} className="text-brand-gold fill-brand-gold" />
                ))}
              </div>
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-gradient-to-br from-brand-green to-brand-gold p-[2px]">
                <div className="w-full h-full rounded-full bg-brand-navy flex items-center justify-center">
                  <span className="text-sm font-bold text-brand-green">
                    {testimonials[current].name.split(" ").map(n => n[0]).join("")}
                  </span>
                </div>
              </div>
              <p className="font-heading text-brand-light font-bold text-lg">{testimonials[current].name}</p>
              <p className="text-brand-light/40 text-sm">{testimonials[current].industry}</p>
            </motion.div>

            <div className="flex items-center justify-center gap-5 mt-10">
              <button onClick={prev} className="w-12 h-12 rounded-full bg-brand-navy/60 border border-brand-light/10 flex items-center justify-center text-brand-light/50 hover:text-brand-green hover:border-brand-green/30 transition-all duration-300">
                <ChevronLeft size={22} />
              </button>
              <div className="flex gap-2.5">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`h-2.5 rounded-full transition-all duration-300 ${i === current ? "bg-gradient-to-r from-brand-green to-brand-gold w-8" : "bg-brand-light/15 w-2.5 hover:bg-brand-light/30"}`}
                  />
                ))}
              </div>
              <button onClick={next} className="w-12 h-12 rounded-full bg-brand-navy/60 border border-brand-light/10 flex items-center justify-center text-brand-light/50 hover:text-brand-green hover:border-brand-green/30 transition-all duration-300">
                <ChevronRight size={22} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 section-divider" />
    </section>
  );
};

export default Testimonials;
