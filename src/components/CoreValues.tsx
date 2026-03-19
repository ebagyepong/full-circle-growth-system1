import { motion } from "framer-motion";
import { BarChart3, Activity, CircleDot, Shield, TrendingUp, Users, Lightbulb } from "lucide-react";

const values = [
  { icon: BarChart3, title: "Data-Driven Decisions", desc: "Every move is backed by insights, not assumptions.", accent: "from-brand-green/15 to-brand-green/5", iconColor: "text-brand-green" },
  { icon: Activity, title: "Results Over Activity", desc: "We measure impact, not just effort.", accent: "from-brand-gold/15 to-brand-gold/5", iconColor: "text-brand-gold" },
  { icon: CircleDot, title: "Full-Circle Thinking", desc: "Strategy, execution, and analysis — all connected.", accent: "from-brand-purple/15 to-brand-purple/5", iconColor: "text-brand-purple" },
  { icon: Shield, title: "Accountability", desc: "We own our outcomes and stand behind every result.", accent: "from-brand-green/15 to-brand-green/5", iconColor: "text-brand-green" },
  { icon: TrendingUp, title: "Continuous Improvement", desc: "We optimize relentlessly because good enough isn't enough.", accent: "from-brand-gold/15 to-brand-gold/5", iconColor: "text-brand-gold" },
  { icon: Users, title: "Client-Centric Approach", desc: "Your growth is our primary KPI.", accent: "from-brand-purple/15 to-brand-purple/5", iconColor: "text-brand-purple" },
  { icon: Lightbulb, title: "Creativity with Purpose", desc: "Bold ideas grounded in strategy and data.", accent: "from-brand-green/15 to-brand-green/5", iconColor: "text-brand-green" },
];

const CoreValues = () => {
  return (
    <section className="py-28 bg-brand-light relative overflow-hidden">
      <div className="absolute inset-0 dot-pattern opacity-40" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-green/10 text-brand-green text-xs font-semibold uppercase tracking-wider mb-6">
            What We Stand For
          </span>
          <h2 className="text-4xl md:text-5xl font-heading text-brand-dark mb-4">
            Our Core <span className="text-gradient-mixed">Values</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-lg">
            The principles that guide every strategy, campaign, and decision we make.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="group bg-card rounded-2xl p-7 border border-border hover:border-brand-green/20 card-lift cursor-default"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${v.accent} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                <v.icon size={22} className={v.iconColor} />
              </div>
              <h3 className="font-heading text-brand-dark font-bold text-lg mb-2">{v.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoreValues;
