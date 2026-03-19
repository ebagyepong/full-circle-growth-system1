import { motion } from "framer-motion";
import { Linkedin } from "lucide-react";

const team = [
  {
    name: "Eunice Essien",
    role: "CEO",
    bio: "Eunice founded 360 Marketing to give businesses the complete marketing infrastructure they need to grow with clarity. She leads the agency with deep expertise in brand strategy, digital marketing, and a results-first mindset.",
    gradient: "from-brand-green via-brand-gold to-brand-green",
  },
  {
    name: "Ebenezer Agyepong",
    role: "Marketing Associate",
    bio: "Ebenezer brings creativity and strategic thinking to every campaign. From content execution to campaign management, he delivers with precision and a focus on measurable outcomes.",
    gradient: "from-brand-gold via-brand-purple to-brand-gold",
  },
];

const Team = () => {
  return (
    <section id="team" className="py-28 bg-brand-light relative overflow-hidden">
      <div className="absolute inset-0 dot-pattern opacity-40" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-purple/10 text-brand-purple text-xs font-semibold uppercase tracking-wider mb-6">
            The Humans
          </span>
          <h2 className="text-4xl md:text-5xl font-heading text-brand-dark mb-4">
            Meet the <span className="text-gradient-mixed">Team</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-lg">
            The people behind the systems, strategies, and results.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="group bg-card rounded-3xl p-9 border border-border hover:border-brand-green/20 card-lift text-center"
            >
              <div className={`w-28 h-28 mx-auto mb-7 rounded-full bg-gradient-to-br ${member.gradient} p-[3px]`}>
                <div className="w-full h-full rounded-full bg-card flex items-center justify-center">
                  <span className="text-3xl font-heading font-bold text-gradient-mixed">
                    {member.name.split(" ").map(n => n[0]).join("")}
                  </span>
                </div>
              </div>
              <h3 className="font-heading text-xl text-brand-dark font-bold">{member.name}</h3>
              <p className="text-brand-green font-semibold text-sm mb-5">{member.role}</p>
              <p className="text-muted-foreground text-sm leading-relaxed mb-5">{member.bio}</p>
              <button className="inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-brand-green transition-colors">
                <Linkedin size={14} />
                Connect
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
