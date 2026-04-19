import { motion } from "framer-motion";

const allSkills = [
  "Java", "Python", "C++", "C", "SQL", "JavaScript",
  "Spring Boot", "Django", "Microservices", "REST APIs", "Express.js",
  "MongoDB", "MySQL", "PostgreSQL", "Elasticsearch", "Redis",
  "Apache Kafka", "AWS Athena", "Docker", "Git", "Linux",
  "System Design", "Data Structures", "Algorithms", "OOP", "SDLC",
  "Event-Driven Architecture", "Real-Time Bidding", "DSP", "High-Throughput Systems",
];

const achievements = [
  {
    title: "ACM ICPC 2020",
    sub: "Amritapuri Regionals",
    metric: "#69",
    desc: "Team rank",
  },
  {
    title: "Google KickStart",
    sub: "Round H",
    metric: "#301",
    desc: "Global rank",
  },
  {
    title: "CodeChef",
    sub: "Competitive Programming",
    metric: "2003",
    desc: "Max rating · 5 Star",
  },
  {
    title: "Codeforces",
    sub: "Competitive Programming",
    metric: "Expert",
    desc: "Rating tier",
  },
  {
    title: "Codjuring · NIT Patna",
    sub: "Hackathon / Contest",
    metric: "#5",
    desc: "Global rank",
  },
  {
    title: "Tekion Award",
    sub: "Business Impact",
    metric: "$4B+",
    desc: "Valuation raised",
  },
];

// Duplicate for seamless marquee loop
const marqueeSkills = [...allSkills, ...allSkills];

export function Skills() {
  return (
    <section id="skills" className="py-20 border-b border-border/40" data-testid="skills-section">
      {/* Section header */}
      <div className="px-10 xl:px-16 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-num">04 — Skills &amp; Achievements</span>
          <h2 className="text-4xl xl:text-5xl font-black leading-[1.05] tracking-tight mt-4">
            Tools &amp; <span className="text-primary">trophies.</span>
          </h2>
        </motion.div>
      </div>

      {/* Marquee skill strip */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="overflow-hidden border-y border-border/40 py-4 mb-14"
        data-testid="skills-marquee"
      >
        <div className="marquee-track">
          {marqueeSkills.map((skill, i) => (
            <span key={i} className="flex items-center shrink-0">
              <span className="font-mono text-xs text-muted-foreground/60 px-5 tracking-wide uppercase hover:text-primary transition-colors cursor-default">
                {skill}
              </span>
              <span className="text-border font-mono text-xs">·</span>
            </span>
          ))}
        </div>
      </motion.div>

      {/* Achievements grid */}
      <div className="px-10 xl:px-16">
        <div className="text-[11px] font-mono text-muted-foreground/50 uppercase tracking-widest mb-6">
          Competitive &amp; Academic Highlights
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
          {achievements.map((a, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              data-testid={`achievement-${i}`}
              className="group border border-border/50 rounded-lg p-5 hover:border-primary/25 hover:bg-primary/[0.025] transition-all duration-200"
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <div>
                  <div className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors leading-tight">
                    {a.title}
                  </div>
                  <div className="text-[11px] font-mono text-muted-foreground mt-0.5">{a.sub}</div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-xl font-black text-primary leading-none">{a.metric}</div>
                  <div className="text-[10px] font-mono text-muted-foreground/60 mt-0.5">{a.desc}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
