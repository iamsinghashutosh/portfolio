import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ArrowUpRight } from "lucide-react";

const navItems = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

const socials = [
  { icon: Github, href: "https://github.com/Ashutosh-Singh-4102", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/ashutoshsingh4/", label: "LinkedIn" },
  { icon: Mail, href: "mailto:singh.ashutosh4102@gmail.com", label: "Email" },
];

const stats = [
  { value: "4", unit: "yrs", label: "Experience" },
  { value: "3M+", unit: "QPS", label: "Scale" },
  { value: "5★", unit: "", label: "CodeChef" },
  { value: "301", unit: "st", label: "KickStart" },
];

export function Sidebar() {
  const [activeSection, setActiveSection] = useState("about");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { threshold: 0.35 }
    );
    navItems.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const handleNav = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <aside
      className="fixed left-0 top-0 h-screen w-[42%] flex flex-col justify-between px-14 py-14 border-r border-border/40 overflow-hidden"
      data-testid="sidebar"
    >
      {/* Subtle background glow */}
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative">
        {/* Logo mark */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <span className="font-mono text-xs tracking-[0.2em] uppercase text-muted-foreground">
            ashutosh.singh
          </span>
        </motion.div>

        {/* Name */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6"
        >
          <h1
            className="text-5xl xl:text-6xl font-black leading-[0.95] tracking-tight text-foreground"
            data-testid="sidebar-name"
          >
            Ashutosh
            <br />
            <span className="text-primary">Singh</span>
            <span className="text-muted-foreground/40">.</span>
          </h1>
        </motion.div>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="mb-2"
        >
          <p className="text-sm font-medium text-foreground/80" data-testid="sidebar-title">
            Software Engineer 2 at{" "}
            <span className="text-primary font-semibold">InMobi</span>
          </p>
          <p className="text-xs text-muted-foreground font-mono mt-1">
            DSP · Demand Side Platform · Ad-Tech
          </p>
        </motion.div>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="rule-solid my-8 origin-left"
        />

        {/* Navigation */}
        <motion.nav
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col gap-1"
          data-testid="sidebar-nav"
        >
          {navItems.map(({ id, label }) => {
            const isActive = activeSection === id;
            return (
              <button
                key={id}
                onClick={() => handleNav(id)}
                data-testid={`sidebar-nav-${id}`}
                className={`flex items-center gap-4 py-2 text-sm transition-all duration-200 text-left ${
                  isActive ? "nav-active text-foreground" : "text-muted-foreground hover:text-foreground/70"
                }`}
              >
                <span className="nav-indicator" />
                {label}
              </button>
            );
          })}
        </motion.nav>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.55 }}
          className="mt-10 grid grid-cols-4 gap-2"
        >
          {stats.map((s, i) => (
            <div key={i} className="text-center" data-testid={`sidebar-stat-${i}`}>
              <div className="text-xl font-black text-primary leading-none">
                {s.value}
                <span className="text-xs font-mono">{s.unit}</span>
              </div>
              <div className="text-[10px] font-mono text-muted-foreground/70 mt-1 uppercase tracking-wide">
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bottom: socials + email */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.7 }}
        className="relative space-y-4"
      >
        <div className="rule-solid" />
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noreferrer" : undefined}
                aria-label={label}
                data-testid={`sidebar-social-${label.toLowerCase()}`}
                className="p-2 text-muted-foreground hover:text-primary rounded-md hover:bg-primary/5 transition-all"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
          <a
            href="mailto:singh.ashutosh4102@gmail.com"
            data-testid="sidebar-hire-cta"
            className="group flex items-center gap-1.5 text-xs font-mono text-muted-foreground hover:text-primary transition-colors underline-amber"
          >
            Hire me
            <ArrowUpRight className="w-3 h-3 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
          </a>
        </div>
      </motion.div>
    </aside>
  );
}
