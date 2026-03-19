import { motion } from "framer-motion";
import { Target, Eye, Workflow, ArrowRight } from "lucide-react";

const stats = [
  {
    icon: Target,
    title: "Mission",
    text: "To build marketing systems that turn potential into performance.",
    color: "text-brand-green",
    bg: "from-brand-green/20 to-brand-green/5",
  },
  {
    icon: Eye,
    title: "Vision",
    text: "To set the standard for structured, data-driven brand growth.",
    color: "text-brand-gold",
    bg: "from-brand-gold/20 to-brand-gold/5",
  },
  {
    icon: Workflow,
    title: "Approach",
    text: "Strategy. Execution. Data. Results. All working together.",
    color: "text-brand-purple",
    bg: "from-brand-purple/20 to-brand-purple/5",
  },
];

const About = () => {
  return (
    <section id="about" className="py-28 bg-brand-dark relative overflow-hidden dot-pattern">
      <div className="absolute top-0 right-1/4 w-[400px] h-[400px] rounded-full bg-brand-green/5 blur-[150px] pointer-events-none" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-green/10 text-brand-green text-xs font-semibold uppercase tracking-wider mb-6">
              <ArrowRight size={12} />
              Our Story
            </span>
            <h2 className="text-4xl md:text-5xl font-heading text-brand-light mb-8 leading-tight">
              Why <span className="text-gradient-green">360 Marketing</span>?
            </h2>
            <div className="space-y-5 text-brand-light/50 leading-relaxed text-lg">
              <p>
                After years in the marketing space, one pattern kept showing up — businesses were spending money and running campaigns but seeing no consistent growth. Not because they lacked potential, but because their marketing was <span className="text-brand-gold font-medium">fragmented</span>.
              </p>
              <p>
                360 Marketing was built to fix that. We build end-to-end systems where strategy, data, execution, and results all work together. <span className="text-brand-green font-medium">Every decision is intentional. Every result is measured.</span>
              </p>
            </div>
          </motion.div>

          <div className="space-y-5">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="glass-card glass-card-hover rounded-2xl p-7 transition-all duration-500 cursor-default"
              >
                <div className="flex items-start gap-5">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.bg} flex items-center justify-center shrink-0`}>
                    <stat.icon size={22} className={stat.color} />
                  </div>
                  <div>
                    <h3 className="font-heading text-brand-light font-bold text-lg mb-1.5">{stat.title}</h3>
                    <p className="text-brand-light/50 text-sm leading-relaxed">{stat.text}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 section-divider" />
    </section>
  );
};

export default About;
