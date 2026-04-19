import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Phone, ArrowUpRight } from "lucide-react";

const contactItems = [
  {
    label: "Email",
    value: "singh.ashutosh4102@gmail.com",
    display: "singh.ashutosh4102\n@gmail.com",
    href: "mailto:singh.ashutosh4102@gmail.com",
    icon: Mail,
  },
  {
    label: "LinkedIn",
    value: "/in/ashutoshsingh4",
    display: "/in/ashutoshsingh4",
    href: "https://www.linkedin.com/in/ashutoshsingh4/",
    icon: Linkedin,
  },
  {
    label: "GitHub",
    value: "Ashutosh-Singh-4102",
    display: "Ashutosh-Singh-4102",
    href: "https://github.com/Ashutosh-Singh-4102",
    icon: Github,
  },
  {
    label: "Phone",
    value: "+91 9628893951",
    display: "+91 9628893951",
    href: "tel:+919628893951",
    icon: Phone,
  },
];

export function Contact() {
  return (
    <section id="contact" className="px-10 xl:px-16 py-20" data-testid="contact-section">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-12"
      >
        <span className="section-num">05 — Contact</span>
        <h2 className="text-4xl xl:text-5xl font-black leading-[1.05] tracking-tight mt-4">
          Let's build<br />
          <span className="text-primary">something great.</span>
        </h2>
        <p className="text-sm text-muted-foreground/80 mt-5 max-w-md leading-relaxed">
          Interesting engineering problems, senior roles, or just a conversation 
          about distributed systems and ad-tech — reach out.
        </p>
      </motion.div>

      {/* Primary CTA */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45, delay: 0.1 }}
        className="mb-12"
      >
        <a
          href="mailto:singh.ashutosh4102@gmail.com"
          data-testid="contact-cta"
          className="group inline-flex items-center gap-3 border border-border/70 rounded-lg px-6 py-4 text-sm font-medium text-foreground/80 hover:text-primary hover:border-primary/40 hover:bg-primary/5 transition-all duration-200 glow-amber"
        >
          <Mail className="w-4 h-4 text-primary" />
          singh.ashutosh4102@gmail.com
          <ArrowUpRight className="w-4 h-4 ml-1 opacity-40 group-hover:opacity-100 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
        </a>
      </motion.div>

      {/* Contact grid */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45, delay: 0.15 }}
        className="grid grid-cols-2 gap-px bg-border/40 border border-border/40 rounded-xl overflow-hidden mb-16"
      >
        {contactItems.map((item, i) => (
          <a
            key={i}
            href={item.href}
            target={item.href.startsWith("http") ? "_blank" : undefined}
            rel={item.href.startsWith("http") ? "noreferrer" : undefined}
            data-testid={`contact-item-${i}`}
            className="group bg-card p-5 hover:bg-primary/5 transition-colors flex flex-col gap-2"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <item.icon className="w-3.5 h-3.5 text-primary/60 group-hover:text-primary transition-colors" />
                <span className="text-[10px] font-mono text-muted-foreground/50 uppercase tracking-widest">
                  {item.label}
                </span>
              </div>
              <ArrowUpRight className="w-3 h-3 text-muted-foreground/30 group-hover:text-primary group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all opacity-0 group-hover:opacity-100" />
            </div>
            <span className="text-xs font-mono text-foreground/70 group-hover:text-foreground transition-colors break-all">
              {item.display}
            </span>
          </a>
        ))}
      </motion.div>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="rule-solid mb-6"
      />
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
        <span className="text-[11px] font-mono text-muted-foreground/40">
          Designed &amp; built by Ashutosh Singh © {new Date().getFullYear()}
        </span>
        <span className="text-[11px] font-mono text-muted-foreground/30">
          Software Engineer 2 · InMobi DSP
        </span>
      </div>
    </section>
  );
}
