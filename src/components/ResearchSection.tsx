import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Cpu, Code2, Database, X, Layers } from "lucide-react";
import { DeliveryNavigationReport } from "./research/DeliveryNavigationReport";
import { SupplyChainAIReport } from "./research/SupplyChainAIReport";

const solutions = [
  {
    id: "01",
    problem: "Last-Mile Delivery Navigation in Gated Communities",
    approach: "GPS + Internal Mapping + Access Management",
    solution: "O(1) Navigation System vs O(n×f) today",
    icon: <Layers className="w-6 h-6 text-primary" />,
    accent: "primary",
    hasModal: true,
  },
  {
    id: "02",
    problem: "AI-Based Production & Demand Intelligence System",
    approach: "Predictive Supply Chain + Multi-Signal Validation",
    solution: "30% Overstock Reduction + 4x Faster Signals",
    icon: <Cpu className="w-6 h-6 text-secondary" />,
    accent: "secondary",
    hasModal: true,
  },
];

const ResearchCard = ({ item, index, onClick }: { item: typeof solutions[0]; index: number; onClick?: () => void }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      onClick={onClick}
      className="relative group h-full cursor-pointer"
    >
      <div className={`absolute -inset-[1px] bg-gradient-to-br transition-opacity duration-500 opacity-20 group-hover:opacity-100 blur-[2px] rounded-2xl
        ${item.accent === 'primary' ? 'from-primary/50 to-transparent' : 'from-secondary/50 to-transparent'}`} 
      />
      
      <div className="relative glass-card h-full p-8 rounded-2xl flex flex-col border border-border/50 group-hover:border-primary/30 transition-colors duration-500">
        <div className="flex items-center justify-between mb-6">
          <div className="p-3 rounded-xl bg-background/50 border border-border group-hover:scale-110 transition-transform duration-500">
            {item.icon}
          </div>
          <span className="font-mono text-[10px] text-muted-foreground tracking-widest">{`R-SRCH_${item.id}`}</span>
        </div>

        <div className="flex-grow space-y-6">
          <div>
            <span className="text-[10px] font-mono text-primary uppercase tracking-tighter mb-2 block">Problem_Statement</span>
            <p className="text-sm font-medium leading-relaxed group-hover:text-foreground transition-colors">
              {item.problem}
            </p>
          </div>

          <div className="relative">
             <div className="absolute -left-4 top-0 bottom-0 w-[1px] bg-gradient-to-b from-primary/30 to-transparent" />
             <span className="text-[10px] font-mono text-secondary uppercase tracking-tighter mb-2 block pl-2">Research_Approach</span>
             <p className="text-sm text-muted-foreground leading-relaxed pl-2">
               {item.approach}
             </p>
          </div>

          <div className="pt-4 mt-auto">
            <div className="flex items-center gap-2 mb-2">
              <Code2 className="w-3 h-3 text-accent" />
              <span className="text-[10px] font-mono text-accent uppercase tracking-tighter block">Implemented_Solution</span>
            </div>
            <p className="text-sm font-semibold text-foreground/90 leading-relaxed italic border-l-2 border-accent/20 pl-3">
              "{item.solution}"
            </p>
          </div>
        </div>

        <div className="pt-6 mt-auto">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`w-full py-3 rounded-xl font-mono text-xs font-medium flex items-center justify-center gap-2 transition-all duration-300 border
              ${item.accent === 'primary' 
                ? 'bg-primary/10 border-primary/30 text-primary hover:bg-primary/20' 
                : 'bg-secondary/10 border-secondary/30 text-secondary hover:bg-secondary/20'}`}
          >
            <span>View Full Research</span>
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </motion.button>
        </div>

        <div className="absolute top-0 right-0 p-2 opacity-0 group-hover:opacity-100 transition-opacity">
           <Database className="w-4 h-4 text-muted-foreground/20" />
        </div>
      </div>

    </motion.div>
  );
};

const ResearchModal = ({ isOpen, onClose, researchId }: { isOpen: boolean; onClose: () => void; researchId: string | null }) => {
  if (!isOpen) return null;
  
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className="fixed inset-0 z-50 bg-background overflow-y-auto"
      >
        <div className="min-h-screen">
          <button
            onClick={onClose}
            aria-label="Close research modal"
            className="fixed top-4 right-4 p-3 rounded-lg bg-card/80 border border-border hover:bg-card hover:border-primary/30 transition-colors z-50 shadow-lg"
          >
            <X className="w-5 h-5 text-muted-foreground" />
          </button>
          <div className="py-10 px-4 md:px-8">
            {researchId === '02' ? <SupplyChainAIReport /> : <DeliveryNavigationReport />}
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

const ResearchSection = () => {
  const [selectedResearch, setSelectedResearch] = useState<string | null>(null);

  const handleCardClick = (item: typeof solutions[0]) => {
    if (item.hasModal) {
      setSelectedResearch(item.id);
    }
  };

  return (
    <section id="research" className="relative py-32 px-6">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="flex items-center gap-3 mb-3">
            <p className="font-mono text-xs text-secondary">04 // RESEARCH</p>
            <div className="h-[1px] w-12 bg-secondary/30" />
          </div>
          <h2 className="font-heading text-3xl md:text-5xl font-bold tracking-tight">
            Research Problems & <br />
            <span className="text-gradient-cyan">Real-World Solutions</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 items-stretch">
          {solutions.map((item, i) => (
            <ResearchCard key={item.id} item={item} index={i} onClick={() => handleCardClick(item)} />
          ))}
        </div>
      </div>
      
      <div className="code-line-divider mt-32 max-w-6xl mx-auto opacity-50" />

      <ResearchModal isOpen={!!selectedResearch} onClose={() => setSelectedResearch(null)} researchId={selectedResearch} />
    </section>
  );
};

export default ResearchSection;