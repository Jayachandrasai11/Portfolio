import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { projectCards } from "@/data/projects";

const ProjectCard = ({ project }: { project: typeof projectCards[0] }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="py-4"
    >
      <div className="relative rounded-xl overflow-hidden bg-card border border-border hover:border-primary/30 transition-all duration-300">
        <div className="flex flex-col md:flex-row">
          <div className="md:w-1/2 h-[200px] md:h-[280px] relative overflow-hidden">
            <img
              src={project.preview}
              alt={project.title}
              loading="lazy"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-background/60" />
            <div className="absolute top-4 left-4">
              <span className="px-3 py-1 bg-primary/20 text-primary border border-primary/30 text-[10px] font-mono rounded-full backdrop-blur-sm">
                PARTICIPANT
              </span>
            </div>
          </div>
          
          <div className="md:w-1/2 p-5 md:p-6 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-white/30 font-mono text-sm">HACKATHON</span>
              <span 
                className="px-2 py-0.5 rounded text-xs font-mono"
                style={{ background: `${project.color}20`, color: project.color }}
              >
                {project.year}
              </span>
            </div>

            <h3 className="font-heading text-xl md:text-2xl font-bold text-white mb-1">
              {project.title}
            </h3>
            
            <p className="font-mono text-xs mb-3" style={{ color: project.color }}>
              {project.subtitle}
            </p>

            <p className="text-muted-foreground text-sm line-clamp-3 mb-4">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-4">
              {project.tech.map((tag, i) => (
                <span key={i} className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded">
                  {tag}
                </span>
              ))}
            </div>

            <Link to={`/project/${project.id}`}>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-2.5 rounded-lg text-sm font-mono bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/20 transition-all"
              >
                View Case Study →
              </motion.button>
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const HackathonSection = () => {
  const hackathonProject = projectCards.find(p => p.id === 3);

  if (!hackathonProject) return null;

  return (
    <section id="hackathon" className="relative py-16 px-6">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <span className="font-mono text-xs text-primary tracking-widest mb-2 block uppercase">Competition Achievement</span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold">
            <span className="text-white">Hackathon </span>
            <span className="text-gradient-cyan">Project</span>
          </h2>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <ProjectCard project={hackathonProject} />
        </div>
      </div>
    </section>
  );
};

export default HackathonSection;
