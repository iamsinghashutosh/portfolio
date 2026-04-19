import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail, ExternalLink } from "lucide-react";

const stats = [
  { value: "3+", label: "Years at Tekion" },
  { value: "5★", label: "CodeChef Rating" },
  { value: "301st", label: "Google KickStart" },
  { value: "$4B+", label: "Valuation Impact" },
];

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden dot-grid"
      data-testid="hero-section"
    >
      {/* Aurora orbs */}
      <div
        className="aurora-orb w-[600px] h-[600px] bg-violet-600/20"
        style={{ top: "-10%", left: "-15%", animationDelay: "0s" }}
      />
      <div
        className="aurora-orb w-[500px] h-[500px] bg-cyan-500/15"
        style={{ top: "20%", right: "-10%", animationDelay: "-4s" }}
      />
      <div
        className="aurora-orb w-[400px] h-[400px] bg-pink-600/10"
        style={{ bottom: "5%", left: "30%", animationDelay: "-8s" }}
      />

      {/* Gradient vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-transparent to-background pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-transparent to-background/60 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full pt-24 pb-16">
        <div className="max-w-4xl">
          {/* Status badge */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-flex items-center gap-2.5 mb-8"
            data-testid="hero-status"
          >
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
            </span>
            <span className="text-xs font-mono text-emerald-400 tracking-wider uppercase">
              Open to opportunities
            </span>
          </motion.div>

          {/* Name */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1
              className="text-6xl md:text-8xl lg:text-9xl font-black leading-[0.9] tracking-tighter mb-4"
              data-testid="hero-name"
            >
              <span className="text-foreground">Ashutosh</span>
              <br />
              <span className="gradient-text">Singh.</span>
            </h1>
          </motion.div>

          {/* Title */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-xl md:text-2xl font-light text-muted-foreground mb-6 mt-6"
            data-testid="hero-title"
          >
            Software Engineer at{" "}
            <span className="text-foreground font-medium">InMobi</span>
            {" · "}
            <span className="font-mono text-base text-primary">Backend · Distributed Systems · CRM</span>
          </motion.p>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-base md:text-lg text-muted-foreground/80 max-w-xl leading-relaxed mb-10"
            data-testid="hero-desc"
          >
            I build high-performance backend systems and scalable architectures. 
            Previously engineered CRM infrastructure at Tekion Corp that helped raise a $4B+ valuation.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="flex flex-wrap items-center gap-4 mb-16"
          >
            <a
              href="#projects"
              data-testid="hero-cta-work"
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-all hover:scale-105 active:scale-95 glow-violet"
            >
              View My Work
              <ExternalLink className="w-4 h-4 group-hover:rotate-12 transition-transform" />
            </a>
            <a
              href="#contact"
              data-testid="hero-cta-contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 text-foreground font-semibold text-sm border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all"
            >
              Get in Touch
            </a>
            <div className="flex items-center gap-1">
              <a
                href="https://github.com/Ashutosh-Singh-4102"
                target="_blank"
                rel="noreferrer"
                data-testid="hero-social-github"
                className="p-2.5 text-muted-foreground hover:text-foreground hover:bg-white/5 rounded-full transition-all"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/ashutoshsingh4/"
                target="_blank"
                rel="noreferrer"
                data-testid="hero-social-linkedin"
                className="p-2.5 text-muted-foreground hover:text-foreground hover:bg-white/5 rounded-full transition-all"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="mailto:singh.ashutosh4102@gmail.com"
                data-testid="hero-social-email"
                className="p-2.5 text-muted-foreground hover:text-foreground hover:bg-white/5 rounded-full transition-all"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          {/* Stats strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.85 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border rounded-2xl overflow-hidden border border-border"
          >
            {stats.map((stat, i) => (
              <div
                key={i}
                className="bg-card px-6 py-5 hover:bg-secondary/60 transition-colors"
                data-testid={`hero-stat-${i}`}
              >
                <div className="text-2xl md:text-3xl font-black gradient-text">{stat.value}</div>
                <div className="text-xs font-mono text-muted-foreground mt-1 uppercase tracking-wide">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground/50"
        data-testid="hero-scroll-indicator"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ArrowDown className="w-4 h-4" />
        </motion.div>
      </motion.div>
    </section>
  );
}
