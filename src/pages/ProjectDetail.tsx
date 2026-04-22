import { useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate, useParams, Link } from "react-router-dom";

import { ExternalLink, Github, AlertTriangle, CheckCircle } from "lucide-react";
import { projects } from "@/data/projects";


const ProjectDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const project = projects.find(p => p.id === Number(id));

  useEffect(() => {
    if (project) {
      document.title = `${project.title} | Chandra's Portfolio`;
    }
    return () => {
      document.title = "Chandra | Python Full Stack Developer Portfolio";
    };
  }, [project]);


  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Link to="/#projects" className="text-primary hover:underline">← Back to Projects</Link>
      </div>
    );
  }

  const currentIndex = projects.findIndex(p => p.id === Number(id));
  const nextProject = projects[(currentIndex + 1) % projects.length];
  const prevProject = projects[(currentIndex - 1 + projects.length) % projects.length];

  const goToProjects = () => {
    navigate('/#projects');
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="relative h-[50vh]">
          <img src={project.preview} alt={project.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />

          <div className="absolute top-4 left-4 right-4 flex justify-between items-center">
            <button
              onClick={goToProjects}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-background/80 border border-border text-sm hover:bg-accent transition-colors"
            >
              ← Back
            </button>
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-6">
            <h1 className="font-heading text-3xl md:text-4xl font-bold text-white mb-2">
              🚀 {project.title}
            </h1>
            <p className="font-mono text-base" style={{ color: project.color }}>
              {project.subtitle}
            </p>
          </div>
        </div>

        <div className="px-6 py-8 space-y-8">
          <div>
            <h2 className="font-heading text-xl font-semibold mb-4 flex items-center gap-2">
              <span>🧩</span> Problem Statement
            </h2>
            <div className="text-muted-foreground text-sm leading-relaxed whitespace-pre-line">
              {project.problem}
            </div>
          </div>

          <div>
            <h2 className="font-heading text-xl font-semibold mb-4 flex items-center gap-2">
              <span>🔍</span> Research & Challenges
            </h2>
            <p className="text-muted-foreground text-sm mb-4">
              While building this system, several real-world challenges surfaced:
            </p>
            <div className="space-y-4">
              {project.challenges.map((challenge, i) => (
                <div key={i} className="p-4 rounded-lg bg-muted/50">
                  <p className="text-foreground font-medium mb-2">{challenge.split('\n')[0]}</p>
                  <p className="text-muted-foreground text-sm">{challenge.split('\n').slice(1).join('\n')}</p>
                </div>
              ))}
            </div>
          </div>

          {project.researchProblems && project.researchProblems.length > 0 && (
            <div>
              <h2 className="font-heading text-xl font-semibold mb-4 flex items-center gap-2">
                <span>📚</span> Research Problems & Real-World Solutions
              </h2>
              <div className="space-y-4">
                {project.researchProblems.map((research, i) => (
                  <div key={i} className="rounded-lg bg-muted/50 overflow-hidden">
                    <div className="flex items-start gap-3 p-4">
                      <div className="p-2 rounded-lg bg-red-500/10">
                        <AlertTriangle className="w-5 h-5 text-red-400" />
                      </div>
                      <div className="flex-1">
                        <p className="text-foreground font-medium mb-1">Problem</p>
                        <p className="text-muted-foreground text-sm whitespace-pre-line">{research.problem}</p>
                      </div>
                    </div>
                    <div className="border-t border-border/50" />
                    <div className="flex items-start gap-3 p-4">
                      <div className="p-2 rounded-lg bg-green-500/10">
                        <CheckCircle className="w-5 h-5 text-green-400" />
                      </div>
                      <div className="flex-1">
                        <p className="text-foreground font-medium mb-1">Solution</p>
                        <p className="text-muted-foreground text-sm whitespace-pre-line">{research.solution}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div>
            <h2 className="font-heading text-xl font-semibold mb-4 flex items-center gap-2">
              <span>💡</span> Real-World Solution I Built
            </h2>
            <div className="text-muted-foreground text-sm leading-relaxed whitespace-pre-line">
              {project.solution}
            </div>
          </div>

          <div>
            <h2 className="font-heading text-xl font-semibold mb-4 flex items-center gap-2">
              <span>⚙️</span> Key Features
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {project.features.map((feature, i) => (
                <div key={i} className="flex items-start gap-3 p-4 rounded-lg bg-muted/50">
                  <span className="text-2xl">{feature.icon}</span>
                  <div>
                    <p className="text-foreground font-medium">{feature.title}</p>
                    <p className="text-muted-foreground text-sm">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-heading text-xl font-semibold mb-4 flex items-center gap-2">
              <span>🛠️</span> Tech Stack
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {project.techCategories.map((cat, i) => (
                <div key={i} className="p-4 rounded-lg bg-muted/50">
                  <p className="text-primary font-mono text-xs mb-2">{cat.title}</p>
                  <div className="flex flex-wrap gap-2">
                    {cat.items.map((item, idx) => (
                      <span key={idx} className="px-2 py-1 bg-card text-muted-foreground text-xs rounded">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-heading text-xl font-semibold mb-4 flex items-center gap-2">
              <span>⚡</span> Impact
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {project.impact.map((item, i) => (
                <div key={i} className="text-center p-4 rounded-lg bg-muted/50">
                  <p className="text-2xl font-bold mb-1" style={{ color: project.color }}>
                    {item.value}
                  </p>
                  <p className="text-muted-foreground text-xs">{item.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            {project.live ? (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 rounded-lg text-sm font-mono bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 transition-colors text-center flex items-center justify-center"
              >
                <ExternalLink className="w-4 h-4 mr-2" />View Live
              </a>
            ) : (
              <button className="flex-1 py-3 rounded-lg text-sm font-mono bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 transition-colors">
                🚀 View Live
              </button>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 rounded-lg text-sm font-mono bg-secondary/10 text-secondary border border-secondary/20 hover:bg-secondary/20 transition-colors text-center flex items-center justify-center"
              >
                <Github className="w-4 h-4 mr-2" />GitHub
              </a>
            )}
          </div>

          <div className="flex justify-between pt-6 border-t border-border">
            <Link
              to={`/project/${prevProject.id}`}
              className="px-4 py-2 rounded-lg bg-muted hover:bg-accent transition-colors text-sm"
            >
              ← {prevProject.title}
            </Link>
            <Link
              to={`/project/${nextProject.id}`}
              className="px-4 py-2 rounded-lg bg-muted hover:bg-accent transition-colors text-sm"
            >
              {nextProject.title} →
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectDetail;