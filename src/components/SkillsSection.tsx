import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "Languages",
    color: "primary",
    skills: ["Python", "JavaScript (ES6+)", "C", "HTML5", "CSS3"],
  },
  {
    title: "Frontend",
    color: "secondary",
    skills: ["React.js", "Bootstrap", "Zustand", "Responsive UI", "Component Architecture"],
  },
  {
    title: "Backend",
    color: "primary",
    skills: ["Django", "REST API Development"],
  },
  {
    title: "Databases",
    color: "accent",
    skills: ["PostgreSQL", "MySQL", "MongoDB"],
  },
  {
    title: "AI / ML",
    color: "secondary",
    skills: ["RAG Systems", "Prompt Engineering", "LLM Integration", "Gemini", "OpenAI"],
  },
  {
    title: "Tools & Cloud",
    color: "accent",
    skills: ["Git", "GitHub", "Postman", "VS Code", "AWS (EC2, S3)", "Cursor"],
  },
];

const colorMap: Record<string, string> = {
  primary: "border-primary/20 hover:border-primary/40 hover:shadow-[0_0_30px_hsl(185_100%_55%/0.1)]",
  secondary: "border-secondary/20 hover:border-secondary/40 hover:shadow-[0_0_30px_hsl(80_100%_55%/0.1)]",
  accent: "border-accent/20 hover:border-accent/40 hover:shadow-[0_0_30px_hsl(50_100%_55%/0.1)]",
};

const textColorMap: Record<string, string> = {
  primary: "text-primary",
  secondary: "text-secondary",
  accent: "text-accent",
};

const SkillsSection = () => {
  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="font-mono text-xs text-primary mb-2">02 // SKILLS</p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold mb-16">
            Tech <span className="text-gradient-warm">Arsenal</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`glass-card p-6 rounded-2xl border transition-all duration-500 ${colorMap[cat.color]} ${
                i === 0 ? "md:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <h3 className={`font-heading font-semibold text-lg mb-4 ${textColorMap[cat.color]}`}>
                {cat.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-lg text-xs font-mono bg-muted/50 text-foreground/80 border border-border/50"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <div className="code-line-divider mt-24 max-w-6xl mx-auto" />
    </section>
  );
};

export default SkillsSection;
