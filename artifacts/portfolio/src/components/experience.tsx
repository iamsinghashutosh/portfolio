import { motion } from "framer-motion";

const experiences = [
  {
    role: "Software Engineer 2",
    company: "InMobi",
    period: "2025 — Present",
    type: "Full-time",
    current: true,
    bullets: [
      "Engineering the Demand Side Platform (DSP) — real-time bidding infrastructure powering ad delivery for advertisers at massive scale.",
      "Systems operate at 3 million queries per second, with latency-critical decisioning requiring sub-millisecond response times.",
      "Driving revenue impact through platform reliability, bid optimization, and scalable backend architecture improvements.",
    ],
    tags: ["Ad-Tech", "DSP", "Real-Time Bidding", "High Scale", "Backend"],
  },
  {
    role: "Software Engineer 2",
    company: "Tekion Corp",
    period: "Apr 2025 — 2025",
    type: "Full-time",
    current: false,
    bullets: [
      "Optimized CRM Scheduler Service with event-driven architecture and in-memory caching, achieving 35% reduction in latency.",
      "Improved system scalability and throughput for enterprise CRM workloads across large automotive dealership networks.",
    ],
    tags: ["Spring Boot", "Kafka", "In-Memory Cache", "Event-Driven"],
  },
  {
    role: "Software Engineer 1",
    company: "Tekion Corp",
    period: "Jan 2024 — Apr 2025",
    type: "Full-time",
    current: false,
    bullets: [
      "Directed CRM deployments with 100% success rate for major dealership launches across US, France, and UK.",
      "Designed a Notification System using Kafka streaming for web, SMS, and email — received 95% positive customer sentiment.",
    ],
    tags: ["Kafka", "Notifications", "CRM", "Multi-region"],
  },
  {
    role: "Associate Software Engineer",
    company: "Tekion Corp",
    period: "Jul 2022 — Dec 2023",
    type: "Full-time",
    current: false,
    bullets: [
      "Built vehicle ownership tracking, appointment creation, and employee scheduling — drove 40% increase in user engagement.",
      "Spearheaded data migration optimizations delivering 70% efficiency gain and doubling data transfer speed.",
    ],
    tags: ["MongoDB", "Elasticsearch", "Microservices", "MySQL"],
  },
  {
    role: "SDE Intern",
    company: "Tekion Corp",
    period: "Jan 2022 — Jun 2022",
    type: "Internship",
    current: false,
    bullets: [
      "Developed a dealership-focused service for appointment and task management, reducing workload by 10%.",
      "Refined Elasticsearch queries for 30% improvement in data retrieval performance.",
    ],
    tags: ["Elasticsearch", "Java", "Spring Boot"],
  },
];

export function Experience() {
  return (
    <section id="experience" className="px-10 xl:px-16 py-20 border-b border-border/40" data-testid="experience-section">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-12"
      >
        <span className="section-num">02 — Experience</span>
        <h2 className="text-4xl xl:text-5xl font-black leading-[1.05] tracking-tight mt-4">
          Where I've<br />
          <span className="text-primary">shipped things.</span>
        </h2>
      </motion.div>

      <div className="space-y-0">
        {experiences.map((exp, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: i * 0.07 }}
            data-testid={`experience-item-${i}`}
            className="group border-b border-border/40 last:border-0 py-8 hover:bg-primary/[0.02] transition-colors -mx-10 xl:-mx-16 px-10 xl:px-16"
          >
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
              <div>
                <div className="flex items-center gap-3 flex-wrap">
                  <h3 className="text-base font-bold text-foreground group-hover:text-primary transition-colors">
                    {exp.role}
                  </h3>
                  <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-muted text-muted-foreground uppercase tracking-wider">
                    {exp.type}
                  </span>
                  {exp.current && (
                    <span className="flex items-center gap-1.5 font-mono text-[10px] px-2 py-0.5 rounded bg-primary/10 text-primary border border-primary/20 uppercase tracking-wider">
                      <span className="w-1 h-1 rounded-full bg-primary animate-pulse" />
                      Now
                    </span>
                  )}
                </div>
                <p className="text-sm text-muted-foreground mt-0.5">
                  <span className="text-foreground/80 font-medium">{exp.company}</span>
                </p>
              </div>
              <span className="font-mono text-xs text-muted-foreground shrink-0 pt-0.5">
                {exp.period}
              </span>
            </div>

            <ul className="space-y-2 mb-4">
              {exp.bullets.map((b, bi) => (
                <li key={bi} className="flex items-start gap-3 text-sm text-muted-foreground/80 leading-relaxed">
                  <span className="mt-2 w-1 h-1 rounded-full bg-primary/50 shrink-0" />
                  {b}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-1.5">
              {exp.tags.map((t, ti) => (
                <span key={ti} className="tag" data-testid={`exp-tag-${i}-${ti}`}>{t}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
