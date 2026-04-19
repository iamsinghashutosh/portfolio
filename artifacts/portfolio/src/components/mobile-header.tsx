import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Github, Linkedin, Mail } from "lucide-react";

const navItems = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export function MobileHeader() {
  const [open, setOpen] = useState(false);

  const handleNav = (id: string) => {
    setOpen(false);
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 150);
  };

  return (
    <>
      {/* Hero content for mobile */}
      <div className="px-6 pt-20 pb-12 border-b border-border/40">
        <span className="font-mono text-xs tracking-[0.18em] uppercase text-muted-foreground">
          ashutosh.singh
        </span>
        <h1 className="text-5xl font-black leading-none tracking-tight mt-4 mb-3">
          Ashutosh <span className="text-primary">Singh</span>
          <span className="text-muted-foreground/40">.</span>
        </h1>
        <p className="text-sm text-muted-foreground font-mono">
          Software Engineer 2 · InMobi DSP
        </p>
      </div>

      {/* Sticky mobile nav */}
      <nav
        className="sticky top-0 z-50 bg-background/90 backdrop-blur-xl border-b border-border/40 px-6 py-3 flex items-center justify-between"
        data-testid="mobile-header"
      >
        <span className="text-sm font-bold text-primary font-mono tracking-wide">AS.</span>
        <button
          onClick={() => setOpen(!open)}
          className="p-2 text-muted-foreground hover:text-foreground transition-colors"
          data-testid="mobile-menu-toggle"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-x-0 top-14 z-40 bg-background/98 backdrop-blur-xl border-b border-border/40 px-6 py-6 flex flex-col gap-1"
          >
            {navItems.map(({ id, label }) => (
              <button
                key={id}
                onClick={() => handleNav(id)}
                className="flex items-center gap-4 py-2.5 text-sm text-muted-foreground hover:text-primary transition-colors text-left border-b border-border/30 last:border-0"
              >
                <span className="w-4 h-px bg-border" />
                {label}
              </button>
            ))}
            <div className="flex items-center gap-3 mt-4 pt-2">
              <a href="https://github.com/Ashutosh-Singh-4102" target="_blank" rel="noreferrer" className="p-2 text-muted-foreground hover:text-primary transition-colors">
                <Github className="w-4 h-4" />
              </a>
              <a href="https://www.linkedin.com/in/ashutoshsingh4/" target="_blank" rel="noreferrer" className="p-2 text-muted-foreground hover:text-primary transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="mailto:singh.ashutosh4102@gmail.com" className="p-2 text-muted-foreground hover:text-primary transition-colors">
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
