import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface WelcomeScreenProps {
  onComplete: () => void;
}

const COMMAND = "from code import canvas";
const CODE_WORDS = ["def", "async", "api", "db", "import", "class", "self", "yield", "lambda", "return", "await", "try", "except", "with", "for", "if", "elif", "else", "pass", "True"];

interface CodeParticle {
  x: number; y: number;
  vx: number; vy: number;
  tx: number; ty: number;
  word: string;
  opacity: number;
  phase: "burst" | "form" | "hold" | "expand";
  color: string;
  size: number;
}

interface LineConn {
  a: number; b: number; opacity: number;
}

const WelcomeScreen = ({ onComplete }: WelcomeScreenProps) => {
  const [visible, setVisible] = useState(true);
  const [typedChars, setTypedChars] = useState(0);
  const [executed, setExecuted] = useState(false);
  const [flash, setFlash] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);
  const [showName, setShowName] = useState(false);
  const [dissolving, setDissolving] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<CodeParticle[]>([]);
  const connsRef = useRef<LineConn[]>([]);
  const phaseRef = useRef<"idle" | "burst" | "form" | "hold" | "expand">("idle");
  const timeRef = useRef(0);

  // Typing
  useEffect(() => {
    if (typedChars >= COMMAND.length) return;
    const delay = 55 + Math.random() * 35;
    const t = setTimeout(() => setTypedChars(c => c + 1), delay);
    return () => clearTimeout(t);
  }, [typedChars]);

  // Sequence
  useEffect(() => {
    if (typedChars < COMMAND.length) return;
    const t1 = setTimeout(() => {
      setExecuted(true);
      setFlash(true);
      phaseRef.current = "burst";
      spawnParticles();
    }, 300);
    const t2 = setTimeout(() => setFlash(false), 500);
    const t3 = setTimeout(() => {
      phaseRef.current = "form";
      setShowWelcome(true);
    }, 2800);
    const t4 = setTimeout(() => {
      phaseRef.current = "hold";
      setShowName(true);
    }, 4400);
    const t5 = setTimeout(() => {
      phaseRef.current = "expand";
      setDissolving(true);
    }, 6800);
    const t6 = setTimeout(() => setVisible(false), 8000);
    return () => [t1, t2, t3, t4, t5, t6].forEach(clearTimeout);
  }, [typedChars]);

  const spawnParticles = () => {
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    const colors = ["#00e5ff", "#76ff03", "#ffea00"];
    const particles: CodeParticle[] = [];
    for (let i = 0; i < 120; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2 + Math.random() * 6;
      // Target: scattered around viewport
      const tx = cx + (Math.random() - 0.5) * window.innerWidth * 0.8;
      const ty = cy + (Math.random() - 0.5) * window.innerHeight * 0.7;
      particles.push({
        x: cx, y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        tx, ty,
        word: CODE_WORDS[i % CODE_WORDS.length],
        opacity: 1,
        phase: "burst",
        color: colors[i % 3],
        size: 8 + Math.random() * 3,
      });
    }
    particlesRef.current = particles;

    // Build connections between nearby particles
    const conns: LineConn[] = [];
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < Math.min(i + 8, particles.length); j++) {
        if (Math.random() > 0.4) {
          conns.push({ a: i, b: j, opacity: 0 });
        }
      }
    }
    connsRef.current = conns;
  };

  // Canvas render loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    let animId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      timeRef.current++;
      const particles = particlesRef.current;
      const conns = connsRef.current;
      const phase = phaseRef.current;

      particles.forEach(p => {
        if (phase === "burst") {
          p.x += p.vx;
          p.y += p.vy;
          p.vx *= 0.95;
          p.vy *= 0.95;
        } else if (phase === "form" || phase === "hold") {
          // Drift toward target positions
          p.x += (p.tx - p.x) * 0.04;
          p.y += (p.ty - p.y) * 0.04;
          // Gentle float
          p.x += Math.sin(timeRef.current * 0.02 + p.tx) * 0.3;
          p.y += Math.cos(timeRef.current * 0.015 + p.ty) * 0.2;
        } else if (phase === "expand") {
          // Push outward
          const cx = canvas.width / 2;
          const cy = canvas.height / 2;
          const dx = p.x - cx;
          const dy = p.y - cy;
          p.x += dx * 0.03;
          p.y += dy * 0.03;
          p.opacity = Math.max(0, p.opacity - 0.02);
        }

        if (p.opacity <= 0) return;

        // Draw word
        ctx.font = `${p.size}px "JetBrains Mono", monospace`;
        ctx.fillStyle = p.color + Math.floor(Math.max(0, Math.min(1, p.opacity)) * 180).toString(16).padStart(2, "0");
        ctx.fillText(p.word, p.x, p.y);
      });

      // Draw connections
      conns.forEach(c => {
        const a = particles[c.a];
        const b = particles[c.b];
        if (!a || !b) return;
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const maxDist = phase === "burst" ? 200 : 250;
        if (dist > maxDist) { c.opacity = Math.max(0, c.opacity - 0.02); }
        else { c.opacity = Math.min(0.3, c.opacity + 0.01); }
        if (c.opacity <= 0) return;
        const lineAlpha = c.opacity * Math.min(a.opacity, b.opacity);
        if (lineAlpha <= 0) return;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = `rgba(0, 229, 255, ${lineAlpha})`;
        ctx.lineWidth = 0.6;
        ctx.stroke();
      });

      animId = requestAnimationFrame(animate);
    };
    animate();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const renderCommand = () => {
    const text = COMMAND.slice(0, typedChars);
    // "from code import canvas" — color: keywords yellow, names green
    const parts = text.split(" ");
    return parts.map((part, i) => {
      const isKeyword = part === "from" || part === "import";
      return (
        <span key={i}>
          {i > 0 && " "}
          <span className={isKeyword ? "text-[#ffea00]" : "text-secondary"}>
            {part}
          </span>
        </span>
      );
    });
  };

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {visible && (
        <motion.div
          key="welcome"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#020208] overflow-hidden"
        >
          <canvas ref={canvasRef} className="absolute inset-0 z-10 pointer-events-none" />

          <AnimatePresence>
            {flash && (
              <motion.div
                initial={{ opacity: 0.6 }}
                animate={{ opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="absolute inset-0 z-30 bg-[#76ff03]/12"
              />
            )}
          </AnimatePresence>

          <div className="relative z-20 flex flex-col items-center text-center px-6">
            {/* Terminal */}
            <motion.div
              animate={showWelcome ? { opacity: 0, y: -25, scale: 0.85 } : { opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="mb-6"
            >
              <div
                className="inline-flex items-center gap-1 px-5 py-3 rounded-lg bg-black/70 border border-[#ffea00]/15 backdrop-blur-sm font-mono text-sm md:text-base"
                style={{ boxShadow: executed ? "0 0 50px rgba(118,255,3,0.15)" : "0 0 25px rgba(255,234,0,0.06)" }}
              >
                <span className="tracking-wide">{renderCommand()}</span>
                {!executed && (
                  <motion.span
                    animate={{ opacity: [1, 0] }}
                    transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse" }}
                    className="inline-block w-2.5 h-5 bg-[#ffea00] ml-0.5"
                  />
                )}
              </div>
            </motion.div>

            {/* Welcome text */}
            <AnimatePresence>
              {showWelcome && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.7, filter: "blur(10px)" }}
                  animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0, scale: 1.1, y: -30 }}
                  transition={{ type: "spring", duration: 1, bounce: 0.15 }}
                  className="flex flex-col items-center"
                >
                  <motion.div
                    initial={{ scale: 0.4, opacity: 0.5 }}
                    animate={{ scale: 4, opacity: 0 }}
                    transition={{ duration: 1.4, ease: "easeOut" }}
                    className="absolute w-20 h-20 rounded-full border border-primary/25"
                  />
                  <h2 className="font-heading text-2xl md:text-4xl lg:text-5xl font-semibold tracking-tight text-foreground/90 mb-3"
                    style={{ textShadow: "0 0 30px rgba(0,229,255,0.3)" }}
                  >
                    Welcome to My Portfolio
                  </h2>

                  <AnimatePresence>
                    {showName && (
                      <motion.div
                        initial={{ opacity: 0, y: 15, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ type: "spring", duration: 0.8, bounce: 0.2 }}
                        className="flex flex-col items-center"
                      >
                        <motion.div
                          initial={{ scale: 0.5, opacity: 0.4 }}
                          animate={{ scale: 3, opacity: 0 }}
                          transition={{ duration: 1, ease: "easeOut" }}
                          className="absolute w-16 h-16 rounded-full border border-secondary/25"
                        />
                        <h1 className="font-heading text-6xl md:text-8xl lg:text-9xl font-bold tracking-tight">
                          <span className="text-gradient-cyan">Chandra</span>
                        </h1>
                        <motion.p
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.3 }}
                          className="mt-2 font-mono text-xs text-muted-foreground tracking-widest uppercase"
                        >
                          Python Full Stack Developer
                        </motion.p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Dissolve particles */}
          {dissolving && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0 z-50 pointer-events-none">
              {Array.from({ length: 40 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 rounded-full"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    backgroundColor: ["#00e5ff", "#76ff03", "#ffea00"][i % 3],
                  }}
                  initial={{ opacity: 0.8, scale: 1 }}
                  animate={{ opacity: 0, scale: 0, y: -(50 + Math.random() * 100), x: (Math.random() - 0.5) * 80 }}
                  transition={{ duration: 0.9, delay: Math.random() * 0.3, ease: "easeOut" }}
                />
              ))}
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default WelcomeScreen;
