import { motion } from "framer-motion";
import { Github, ArrowUpRight } from "lucide-react";

const projects = [
  {
    num: "01",
    title: "TourMate WebApp",
    period: "Sept 2020 – Dec 2020",
    description:
      "Led a team of 5 to build a personalised travel planning application. Integrated FourSquare and Google Directions APIs for dynamic routing and location-aware scheduling. Resulted in 40% improvement in travel planning efficiency for test users.",
    metric: { value: "40%", label: "Efficiency gain" },
    tags: ["LAMP Stack", "PHP", "JavaScript", "FourSquare API", "Google Maps"],
    github: "https://github.com/Ashutosh-Singh-4102",
  },
  {
    num: "02",
    title: "IIITS Online Judge",
    period: "March 2020 – July 2020",
    description:
      "Developed a full-featured competitive coding practice platform with secure sandboxed code execution, paired with a Django-based discussion forum for collaborative learning. Improved student participation by 30% and boosted user interactions by 25%.",
    metric: { value: "30%", label: "More participation" },
    tags: ["Django", "Python", "PostgreSQL", "Docker", "Sandbox VM"],
    github: "https://github.com/Ashutosh-Singh-4102",
  },
];

export function Projects() {
  return (
    <section id="projects" className="px-10 xl:px-16 py-20 border-b border-border/40" data-testid="projects-section">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="flex items-end justify-between mb-12"
      >
        <div>
          <span className="section-num">03 — Projects</span>
          <h2 className="text-4xl xl:text-5xl font-black leading-[1.05] tracking-tight mt-4">
            Things I've<br />
            <span className="text-primary">built.</span>
          </h2>
        </div>
        <a
          href="https://github.com/Ashutosh-Singh-4102"
          target="_blank"
          rel="noreferrer"
          data-testid="projects-github"
          className="group flex items-center gap-1.5 text-xs font-mono text-muted-foreground hover:text-primary transition-colors underline-amber mb-1"
        >
          GitHub
          <ArrowUpRight className="w-3 h-3 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
        </a>
      </motion.div>

      <div className="space-y-0">
        {projects.map((p, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: i * 0.1 }}
            data-testid={`project-card-${i}`}
            className="group border border-border/50 rounded-xl p-7 mb-5 last:mb-0 hover:border-primary/25 hover:bg-primary/[0.02] transition-all duration-300"
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div className="flex items-center gap-4">
                <span className="font-mono text-xs text-primary/50">{p.num}</span>
                <div>
                  <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                    {p.title}
                  </h3>
                  <span className="font-mono text-xs text-muted-foreground">{p.period}</span>
                </div>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                {/* Impact metric */}
                <div className="text-right hidden sm:block">
                  <div className="text-2xl font-black text-primary leading-none">{p.metric.value}</div>
                  <div className="text-[10px] font-mono text-muted-foreground mt-0.5">{p.metric.label}</div>
                </div>
                <a
                  href={p.github}
                  target="_blank"
                  rel="noreferrer"
                  data-testid={`project-github-${i}`}
                  className="p-2 text-muted-foreground hover:text-primary hover:bg-primary/5 rounded-md transition-all"
                >
                  <Github className="w-4 h-4" />
                </a>
              </div>
            </div>

            <p className="text-sm text-muted-foreground/80 leading-relaxed mb-5">{p.description}</p>

            <div className="flex flex-wrap gap-1.5">
              {p.tags.map((t, ti) => (
                <span key={ti} className="tag" data-testid={`project-tag-${i}-${ti}`}>{t}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
