import { motion } from "framer-motion";

const facts = [
  { label: "Location", value: "India" },
  { label: "Education", value: "B.Tech CSE · IIIT Sricity · 8.82 CGPA" },
  { label: "Specialization", value: "Backend · Distributed Systems · Ad-Tech" },
  { label: "Availability", value: "Open to senior roles" },
];

export function About() {
  return (
    <section id="about" className="px-10 xl:px-16 py-20 border-b border-border/40" data-testid="about-section">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <span className="section-num">01 — About</span>

        <h2 className="text-4xl xl:text-5xl font-black leading-[1.05] tracking-tight mt-4 mb-10">
          Engineering at scale,<br />
          <span className="text-primary">by design.</span>
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 xl:grid-cols-5 gap-10">
        {/* Main bio */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="xl:col-span-3 space-y-5 text-[15px] text-muted-foreground leading-relaxed"
        >
          <p>
            I'm a software engineer building the ad-tech infrastructure that powers 
            modern advertising at scale. At{" "}
            <span className="text-foreground font-medium">InMobi</span>, I work on the 
            Demand Side Platform (DSP) team, engineering systems that handle{" "}
            <span className="text-primary font-semibold">3 million queries per second</span>{" "}
            and drive measurable revenue impact for advertisers worldwide.
          </p>
          <p>
            Before InMobi, I spent 3+ years at{" "}
            <span className="text-foreground font-medium">Tekion Corp</span> growing from 
            intern to Software Engineer II, building enterprise CRM products used by 
            automotive dealerships across the US, France, and UK. A CRM launch I led 
            contributed to Tekion raising a{" "}
            <span className="text-foreground font-medium">$4B+ valuation</span>.
          </p>
          <p>
            I hold a B.Tech in Computer Science from IIIT Sricity (CGPA 8.82/10). 
            Competitive programming sharpened how I think about systems — every 
            decision has a cost, and I know how to measure it.
          </p>
        </motion.div>

        {/* Fact table */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="xl:col-span-2"
        >
          <div className="border border-border/60 rounded-lg overflow-hidden">
            {facts.map((fact, i) => (
              <div
                key={i}
                className="grid grid-cols-2 border-b border-border/40 last:border-0 hover:bg-primary/3 transition-colors"
                data-testid={`about-fact-${i}`}
              >
                <div className="px-4 py-3.5 border-r border-border/40 text-[11px] font-mono text-muted-foreground/60 uppercase tracking-wider flex items-center">
                  {fact.label}
                </div>
                <div className="px-4 py-3.5 text-[13px] text-foreground/90 font-medium flex items-center">
                  {fact.value}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
