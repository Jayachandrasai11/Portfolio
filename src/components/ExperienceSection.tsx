import { motion } from "framer-motion";

const timeline = [
  {
    type: "education",
    title: "B.Tech — Computer Science & Data Science",
    org: "G. Pulla Reddy Engineering College (JNTUA), Andhra Pradesh",
    period: "2021 – 2025",
    description: "Focused on data structures, algorithms, web development, and distributed systems.",
  },
  {
    type: "experience",
    title: "AI/ML Engineering Intern",
    org: "Hexart",
    period: "Dec 2024 – Mar 2025",
    description: "Identified and solved the problem of slow, error-prone manual plant disease diagnosis by designing a real-time image-based detection system for farmers.",
  },
  {
    type: "experience",
    title: "Production-Grade AI Project",
    org: "Recruiter AI",
    period: "Nov 2025 – Jan 2026",
    description: "Designed and built an AI-powered recruitment automation platform to eliminate manual resume screening inefficiencies by implementing intelligent candidate ranking, semantic matching, and real-time hiring insights for recruiters.",
  },
  {
    type: "experience",
    title: "Vera AI Engine — Participant",
    org: "magicpin AI Challenge",
    period: "May 2026",
    description: "Architected a Deterministic Expert System using FastAPI and Redis to automate growth messaging for merchants. Built a resilient evaluation engine featuring Hinglish intent detection and sub-10ms latency logic.",
  },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="font-mono text-xs text-primary mb-2">05 // JOURNEY</p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold mb-16">
            Experience & <span className="text-gradient-warm">Education</span>
          </h2>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-secondary/30 to-accent/50 md:-translate-x-px" />

          {timeline.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className={`relative mb-12 md:w-1/2 ${
                i % 2 === 0 ? "md:pr-12 ml-12 md:ml-0" : "md:pl-12 md:ml-auto ml-12"
              }`}
            >
              {/* Dot */}
              <div
                className={`absolute w-3 h-3 rounded-full top-2 ${
                  i % 2 === 0 ? "-left-[30px] md:-right-[6px] md:left-auto" : "-left-[30px] md:-left-[6px]"
                } ${item.type === "education" ? "bg-accent" : "bg-primary"}`}
              />

              <div className="glass-card p-5 rounded-xl">
                <div className="flex items-center gap-2 mb-2">
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded ${
                    item.type === "education" ? "bg-accent/10 text-accent" : "bg-primary/10 text-primary"
                  }`}>
                    {item.type}
                  </span>
                  <span className="text-[10px] font-mono text-muted-foreground">{item.period}</span>
                </div>
                <h3 className="font-heading font-semibold text-base mb-1">{item.title}</h3>
                <p className="text-xs text-primary/70 font-mono mb-2">{item.org}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <div className="code-line-divider mt-24 max-w-6xl mx-auto" />
    </section>
  );
};

export default ExperienceSection;
