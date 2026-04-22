import { motion } from "framer-motion";

const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-mono text-xs text-primary mb-2">01 // ABOUT</p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold mb-16">
            About <span className="text-gradient-cyan">Me</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <p className="text-muted-foreground leading-relaxed">
              I’m a Software Engineer focused on building AI-powered applications and scalable backend systems using Python and modern web technologies. I specialize in turning real-world problems into efficient, production-ready solutions by combining machine learning, APIs, and full-stack development.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              During my experience as an AI/ML Engineering Intern at Hexart, I worked on solving practical challenges in agriculture by developing a real-time plant disease detection system, improving prediction efficiency and reducing manual effort. This hands-on work strengthened my ability to design and deploy end-to-end ML systems.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              I’ve built projects like a full-stack AI recruitment platform that leverages RAG and LLM integration to automate resume screening and improve hiring efficiency. My approach focuses on designing clean system architectures, optimizing performance, and delivering measurable impact.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              I follow a structured development process—breaking systems into modular components, validating iteratively, and ensuring smooth integration across frontend, backend, and data layers.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Currently, I’m looking to contribute to teams working on AI-driven products, backend systems, or full-stack applications where performance, scalability, and real-world impact matter.
            </p>
            <div className="flex flex-wrap gap-3">
              {["AI/ML Engineering", "Backend Scalability", "System Architecture", "RAG & LLMs", "Python Ecosystem"].map(
                (tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 rounded-lg text-xs font-mono bg-muted text-muted-foreground border border-border"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="relative"
          >
            <div className="glass-card p-8 rounded-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-[60px]" />
              <div className="font-mono text-sm space-y-2 text-muted-foreground">
                <p><span className="text-secondary">class</span> <span className="text-primary">Chandra</span>:</p>
                <p className="pl-4"><span className="text-secondary">def</span> <span className="text-accent">__init__</span>(self):</p>
                <p className="pl-8">self.name = <span className="text-secondary">"Chandra"</span></p>
                <p className="pl-8">self.role = <span className="text-secondary">"Software Engineer | AI & Backend"</span></p>
                <p className="pl-8">self.specialties = [<span className="text-secondary">"RAG"</span>, <span className="text-secondary">"LLMs"</span>, <span className="text-secondary">"Distributed Systems"</span>]</p>
                <p className="pl-8">self.passion = <span className="text-secondary">"Scaling intelligent solutions"</span></p>
                <p className="pl-4"><span className="text-secondary">def</span> <span className="text-accent">deploy_impact</span>(self):</p>
                <p className="pl-8"><span className="text-secondary">return</span> <span className="text-primary">"Real-world problems {"->"} Optimized code"</span></p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      <div className="code-line-divider mt-24" />
    </section>
  );
};

export default AboutSection;
