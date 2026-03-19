import { Zap } from "lucide-react";

const footerLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Pricing", href: "#pricing" },
  { label: "Team", href: "#team" },
  { label: "Contact", href: "#contact" },
];

const Footer = () => {
  return (
    <footer className="bg-brand-dark relative overflow-hidden">
      <div className="section-divider" />
      
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <a href="#" className="font-heading text-2xl font-bold text-brand-light flex items-center gap-1 mb-4">
              <span className="text-gradient-green">360</span>
              <span className="text-brand-gold">.</span>
            </a>
            <p className="text-brand-light/40 text-sm leading-relaxed">
              Data-Driven. Full-Circle Marketing. We build complete marketing systems that connect strategy, execution, and results.
            </p>
          </div>

          <div>
            <h4 className="font-heading font-bold text-brand-light mb-5 text-xs uppercase tracking-[0.2em]">Quick Links</h4>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-brand-light/40 hover:text-brand-green transition-colors duration-300">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-brand-light mb-5 text-xs uppercase tracking-[0.2em]">Get in Touch</h4>
            <div className="space-y-3 text-sm text-brand-light/40">
              <p>0201008993 | 0558800904</p>
              <p>hello@360marketing.com</p>
              <p>Accra, Ghana</p>
            </div>
            <div className="flex items-center gap-3 mt-5">
              {["Instagram", "Facebook", "TikTok", "LinkedIn"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-8 h-8 rounded-full bg-brand-light/5 border border-brand-light/10 flex items-center justify-center text-brand-light/30 hover:text-brand-green hover:border-brand-green/30 transition-all duration-300"
                  title={social}
                >
                  <span className="text-[10px] font-bold">{social[0]}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="section-divider mb-6" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-brand-light/25">
            © 2025 360 Marketing. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-xs text-brand-light/25">
            <Zap size={10} className="text-brand-green" />
            <span>Data-Driven. Full-Circle Marketing.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
