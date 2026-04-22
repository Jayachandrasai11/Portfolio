import { useState, useEffect } from "react";
import { motion } from "framer-motion";

// SVG Icons
const RocketIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2ZM11 18.92V22H13V18.92C17.06 18.44 20 15.07 20 11V7L12 3L4 7V11C4 15.07 6.94 18.44 11 18.92ZM12 16C9.79 16 8 14.21 8 12C8 9.79 9.79 8 12 8C14.21 8 16 9.79 16 12C16 14.21 14.21 16 12 16Z"/>
  </svg>
);

const PythonIcon = () => (
  <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2a8 8 0 0 0-8 8c0 1.94.67 3.73 1.78 5.16l-.25.26a1.5 1.5 0 0 0 0 2.12l.71.71a1.5 1.5 0 0 0 2.12 0l.26-.25A7.95 7.95 0 0 0 12 22a8 8 0 0 0 8-8c0-1.94-.67-3.73-1.78-5.16l.25-.26a1.5 1.5 0 0 0 0-2.12l-.71-.71a1.5 1.5 0 0 0-2.12 0l-.26.25A7.95 7.95 0 0 0 12 2z"/>
    <path d="M9 10a1 1 0 1 0 0-2 1 1 0 0 0 0 2z"/>
    <path d="M15 10a1 1 0 1 0 0-2 1 1 0 0 0 0 2z"/>
    <path d="M9 16c2 1 4 1 6 0"/>
  </svg>
);

const skills = [
  "Django/Flask • React/Next.js • PostgreSQL/MongoDB • Docker & Cloud",
  "REST APIs • GraphQL • CI/CD • AWS/GCP",
  "TailwindCSS • TypeScript • Redis • Celery",
];

const HeroSection = () => {
  const [subtitle, setSubtitle] = useState("");
  const [skillIndex, setSkillIndex] = useState(0);
  const fullSubtitle = "Python Full Stack Developer | Crafting Scalable Digital Realms";

  // Typing effect
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setSubtitle(fullSubtitle.slice(0, i + 1));
      i++;
      if (i >= fullSubtitle.length) clearInterval(interval);
    }, 40);
    return () => clearInterval(interval);
  }, []);

  // Cycling skills
  useEffect(() => {
    const interval = setInterval(() => {
      setSkillIndex((prev) => (prev + 1) % skills.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6">
      {/* Nebula glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-secondary/5 rounded-full blur-[100px]" />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-accent/5 rounded-full blur-[80px] -translate-x-1/2 -translate-y-1/2" />
      </div>

      {/* Floating code snippets */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-[0.06]">
        {["def main():", "import flask", "class App:", "async def fetch():", "docker-compose up", "pip install"].map(
          (code, i) => (
            <motion.span
              key={i}
              className="absolute font-mono text-sm text-primary"
              style={{
                top: `${15 + i * 14}%`,
                left: `${5 + (i % 3) * 35}%`,
              }}
              animate={{ y: [0, -10, 0], opacity: [0.3, 0.7, 0.3] }}
              transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut" }}
            >
              {code}
            </motion.span>
          )
        )}
      </div>

      <div className="relative z-10 text-center max-w-4xl">
        {/* Python snake icon */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", duration: 1.2, bounce: 0.4 }}
          className="mx-auto mb-8 w-24 h-24 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center glow-cyan"
        >
          <span className="text-5xl">🐍</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold mb-4 tracking-tight"
        >
          Hi, I'm{" "}
          <span className="text-gradient-cyan">Chandra</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mb-6"
        >
          <p className="font-mono text-lg md:text-xl text-muted-foreground">
            {subtitle}
            <span className="border-r-2 border-primary ml-1 animate-typing-cursor">&nbsp;</span>
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mb-10 h-8"
        >
          <motion.p
            key={skillIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="font-mono text-sm text-primary/70"
          >
            {skills[skillIndex]}
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8"
        >
          <a
            href="#projects"
            className="px-8 py-3.5 rounded-xl bg-primary text-primary-foreground font-heading font-semibold text-sm glow-cyan hover:shadow-[0_0_40px_hsl(185_100%_55%/0.4)] transition-all duration-300 hover:-translate-y-0.5"
          >
            Explore My Projects
          </a>
          <a
            href="#contact"
            className="px-8 py-3.5 rounded-xl border border-primary/30 text-primary font-heading font-semibold text-sm hover:bg-primary/10 transition-all duration-300 hover:-translate-y-0.5"
          >
            Let's Connect
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono bg-secondary/10 text-secondary border border-secondary/20">
            <RocketIcon />
            Fresher Building Big
          </span>
        </motion.div>
      </div>

      {/* Scroll prompt */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs font-mono text-muted-foreground">Enter the CodeCanvas</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-primary"
        >
          ↓
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
