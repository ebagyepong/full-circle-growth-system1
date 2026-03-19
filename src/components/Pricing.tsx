import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Check, Crown, Zap, Rocket } from "lucide-react";

const plans = [
  {
    name: "Starter",
    icon: Zap,
    price: "GHS3,500",
    period: "/mo",
    features: [
      "2 social media platforms",
      "8 content posts per month",
      "SMS marketing (1 campaign)",
      "Lead generation setup",
      "Monthly performance report",
    ],
    bestFor: "Startups, Salons, Small Retailers",
    highlighted: false,
    accent: "brand-green",
  },
  {
    name: "Business Growth",
    icon: Crown,
    price: "GHS5,000",
    period: "/mo",
    features: [
      "3 social media platforms",
      "12–16 posts + reels per month",
      "Email marketing (2 campaigns)",
      "SMS marketing included",
      "Google Ads management",
      "Monthly strategy call",
    ],
    bestFor: "SMEs, Online Brands",
    highlighted: true,
    accent: "brand-gold",
  },
  {
    name: "Premium",
    icon: Rocket,
    price: "GHS7,000",
    period: "/mo",
    features: [
      "4 social media platforms",
      "20+ content pieces per month",
      "Email + SMS marketing",
      "Client outreach campaigns",
      "2x physical visits per month",
      "Full lead tracking & reporting",
    ],
    bestFor: "FMCG, Corporate, B2B",
    highlighted: false,
    accent: "brand-purple",
  },
];

const addons = [
  { name: "Extra Visit", price: "GHS500" },
  { name: "Influencer Campaign", price: "GHS1,000+" },
  { name: "Activations", price: "Custom" },
  { name: "CRM Setup", price: "GHS1,500" },
  { name: "Photo/Video Production", price: "Custom" },
];

const Pricing = () => {
  return (
    <section id="pricing" className="py-28 bg-brand-light relative overflow-hidden">
      <div className="absolute inset-0 dot-pattern opacity-40" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-gold/10 text-brand-dark text-xs font-semibold uppercase tracking-wider mb-6">
            <Crown size={12} className="text-brand-gold" />
            Investment
          </span>
          <h2 className="text-4xl md:text-5xl font-heading text-brand-dark mb-4">
            Transparent <span className="text-gradient-mixed">Pricing</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-lg">
            Choose the plan that matches your growth stage. Scale up anytime.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-14">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className={`relative rounded-3xl p-8 card-lift ${
                plan.highlighted
                  ? "bg-brand-navy text-brand-light gradient-border green-glow scale-[1.04]"
                  : "bg-card text-card-foreground border border-border"
              }`}
            >
              {plan.highlighted && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-5 py-1.5 rounded-full bg-gradient-to-r from-brand-green to-brand-gold text-brand-dark text-xs font-bold shadow-lg">
                  ⭐ Most Popular
                </span>
              )}
              <div className={`w-10 h-10 rounded-xl mb-4 flex items-center justify-center ${
                plan.highlighted ? "bg-brand-gold/15" : "bg-brand-green/10"
              }`}>
                <plan.icon size={20} className={plan.highlighted ? "text-brand-gold" : "text-brand-green"} />
              </div>
              <h3 className="font-heading text-xl mb-3">{plan.name}</h3>
              <div className="mb-7">
                <span className="text-5xl font-heading font-bold">{plan.price}</span>
                <span className={plan.highlighted ? "text-brand-light/50" : "text-muted-foreground"}>{plan.period}</span>
              </div>
              <ul className="space-y-3.5 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                      plan.highlighted ? "bg-brand-green/20" : "bg-brand-green/10"
                    }`}>
                      <Check size={12} className="text-brand-green" />
                    </div>
                    <span className={plan.highlighted ? "text-brand-light/70" : "text-muted-foreground"}>{f}</span>
                  </li>
                ))}
              </ul>
              <p className={`text-xs mb-7 ${plan.highlighted ? "text-brand-light/40" : "text-muted-foreground"}`}>
                Best for: {plan.bestFor}
              </p>
              <a href="#contact" className="block">
                <Button
                  variant={plan.highlighted ? "cta" : "ctaOutline"}
                  className="w-full"
                  size="lg"
                >
                  Get Started
                </Button>
              </a>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-sm text-muted-foreground mb-5 font-medium">Add-ons available:</p>
          <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
            {addons.map((addon) => (
              <div key={addon.name} className="px-5 py-2.5 rounded-full bg-card border border-border text-sm card-lift cursor-default">
                <span className="font-semibold text-brand-dark">{addon.name}</span>
                <span className="text-brand-green ml-2 font-medium">{addon.price}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Pricing;
