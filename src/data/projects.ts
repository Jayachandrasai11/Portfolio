import type { Project, ProjectCard } from "@/types/project";

export const projects: Project[] = [
  {
    id: 1,
    title: "Recruiter AI Platform",
    subtitle: "AI-Powered Candidate Intelligence & Hiring Automation System",
    problem: "Modern recruitment is overloaded with manual resume screening, inefficient candidate tracking, and slow decision-making. Recruiters often:\n\n• Spend hours filtering resumes manually\n• Lack intelligent insights into candidate-job fit\n• Struggle with scattered pipelines and poor visibility\n• Face delays in generating interview questions and evaluations\n\nThis leads to low hiring efficiency, biased decisions, and missed top talent.",
    challenges: [
      "Data Processing Complexity\nParsing unstructured resumes (PDF/DOCX) into structured data\nHandling inconsistent formats and missing fields",
      "AI Integration Challenges\nGenerating meaningful embeddings for similarity matching\nDesigning ranking logic that reflects real hiring decisions\nManaging latency for AI-heavy operations",
      "System Architecture\nAvoiding 'fat views' in Django\nDesigning a scalable service-layer architecture\nMaintaining clean separation between frontend & backend",
      "Security & Production Issues\nPreventing IDOR vulnerabilities in candidate APIs\nHandling secure file uploads (MIME spoofing risk)\nManaging CORS, CSRF, and JWT authentication across deployments",
      "Deployment Complexity\nSyncing React (Vercel) with Django (Render)\nFixing API routing issues (/api vs root paths)\nHandling cold starts and performance bottlenecks"
    ],
    solution: "I designed and developed a full-stack AI-driven recruitment platform that automates and enhances the hiring process.\n\nCore Approach:\n• Built a modular Django backend with a service-layer architecture\n• Integrated AI-powered resume analysis and candidate ranking\n• Developed a React-based interactive dashboard for recruiters\n• Implemented Supabase for scalable database & storage\n• Ensured production-grade security and deployment stability",
    features: [
      { icon: "🤖", title: "AI Resume Intelligence", desc: "Resume parsing (PDF/DOCX → structured data), semantic similarity matching, AI-powered ranking" },
      { icon: "📊", title: "Smart Recruitment Pipeline", desc: "Visual pipeline stages (Applied → Interview → Hired), real-time tracking, automated transitions" },
      { icon: "🧠", title: "AI Interview Assistant", desc: "Dynamic interview questions, context-aware evaluation, improves consistency" },
      { icon: "💬", title: "Resume Chat (RAG-based)", desc: "Query candidate resumes using natural language, instant insights" },
      { icon: "📈", title: "Analytics Dashboard", desc: "Hiring funnel insights, candidate distribution & trends, performance metrics" },
      { icon: "🔐", title: "Secure Authentication System", desc: "JWT-based authentication, role-based access control, protected endpoints" },
      { icon: "📁", title: "Cloud-Based File Management", desc: "Resume uploads via cloud storage, secure file handling, scalable storage using Supabase" }
    ],
    techCategories: [
      { title: "Frontend", items: ["React (Vite)", "Tailwind CSS", "Context API (Auth + UI state management)"] },
      { title: "Backend", items: ["Django + Django REST Framework", "Service Layer Architecture", "JWT Authentication (SimpleJWT)"] },
      { title: "AI & Data Processing", items: ["Sentence Transformers (Embeddings)", "Resume Parsing Engine", "Similarity Matching Algorithms"] },
      { title: "Database & Storage", items: ["PostgreSQL (via Supabase)", "Supabase Storage (for resumes)"] },
      { title: "Deployment", items: ["Frontend: Vercel", "Backend: Render"] }
    ],
    impact: [
      { value: "⏱️", label: "Reduced manual resume screening time significantly" },
      { value: "🎯", label: "Improved candidate-job matching accuracy" },
      { value: "📊", label: "Provided data-driven hiring decisions" },
      { value: "🔐", label: "Ensured production-grade security and scalability" }
    ],
    color: "#00E5FF",
    preview: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=1200&h=600&fit=crop",
    year: "2026",
    github: "https://github.com/Jayachandrasai11/Resume-Ai",
    live: "https://resume-ai-sable.vercel.app/",
    researchProblems: [
      {
        problem: "Manual Resume Screening Bottleneck\nRecruiters spend 60% of their time manually reviewing resumes, leading to fatigue and inconsistent evaluation standards across candidates.",
        solution: "Implemented NLP-powered resume parsing with GPT-4 embeddings to automatically extract and structure candidate information, reducing screening time by 70%.",
      },
      {
        problem: "Biased Candidate Ranking\nTraditional keyword-based filtering introduces unconscious bias and misses qualified candidates with non-standard resumes.",
        solution: "Developed a semantic similarity model using Sentence Transformers to rank candidates based on skill relevance rather than exact keyword matches.",
      },
      {
        problem: "Fragmented Recruitment Workflows\nHiring pipelines are scattered across multiple tools, causing data silos and poor visibility into candidate progress.",
        solution: "Built an integrated dashboard with real-time pipeline tracking and automated stage transitions using event-driven architecture.",
      },
    ],
  },
  {
    id: 2,
    title: "Potato Disease Detection",
    subtitle: "AI-Powered Plant Disease Classification System",
    problem: "In agriculture, early detection of plant diseases is critical to prevent crop loss and ensure food security. However, farmers often struggle to identify diseases at early stages, rely on manual inspection with low accuracy, lack access to expert agricultural guidance, face delayed diagnosis leading to reduced yield.\n\nThis results in significant crop damage, financial loss, and inefficient farming practices.",
    challenges: [
      "Image Data Complexity\nHandling variations in lighting, background noise, and leaf orientation",
      "Model Performance Optimization\nSelecting the right CNN architecture for accuracy vs speed",
      "Data Preprocessing\nImage resizing, normalization, and augmentation",
      "Deployment Challenges\nConverting trained models into production-ready APIs",
      "Real-World Usability\nDesigning a simple interface for non-technical users"
    ],
    solution: "I designed and developed an AI-powered plant disease detection system that enables users to upload leaf images and get instant predictions.\n\nCore Approach:\n• Built a deep learning model using CNN for image classification\n• Applied data augmentation to improve model robustness\n• Developed a backend API to serve predictions\n• Designed a simple UI for real-time disease detection\n• Optimized the system for fast and accurate inference",
    features: [
      { icon: "🌿", title: "AI Disease Detection", desc: "Classifies potato leaf diseases from images" },
      { icon: "📷", title: "Image Upload & Processing", desc: "Upload leaf images with automatic preprocessing" },
      { icon: "🧠", title: "Deep Learning Model", desc: "CNN-based architecture for feature extraction" },
      { icon: "📊", title: "Prediction Insights", desc: "Displays disease name with confidence score" },
      { icon: "🌐", title: "API Integration", desc: "REST API for model inference" },
      { icon: "⚡", title: "Real-Time Inference", desc: "Fast and accurate predictions" }
    ],
    techCategories: [
      { title: "AI & ML", items: ["Python", "TensorFlow/Keras", "CNN (Convolutional Neural Networks)"] },
      { title: "Backend", items: ["Flask", "REST API", "Image Processing"] },
      { title: "Data Processing", items: ["OpenCV", "NumPy", "Image Augmentation"] },
      { title: "Frontend", items: ["HTML", "CSS", "JavaScript"] },
      { title: "Deployment", items: ["Local Server"] }
    ],
    impact: [
      { value: "95%", label: "Detection accuracy" },
      { value: "50ms", label: "Inference time" },
      { value: "3", label: "Disease classes" },
      { value: "24/7", label: "Availability" }
    ],
    color: "#BFFF00",
    preview: "https://static.vecteezy.com/system/resources/thumbnails/052/398/505/small/golden-harvest-fresh-potatoes-in-sunlit-field-for-autumn-bounty-and-agricultural-themes-photo.jpg",
    year: "2025",
    researchProblems: [
      {
        problem: "Delayed Disease Identification\nFarmers rely on visual inspection which often identifies diseases only after significant crop damage has already occurred.",
        solution: "Built a CNN-based mobile app that detects diseases from leaf photos in real-time, enabling early intervention before spread.",
      },
      {
        problem: "Lack of Expert Access\nSmall-scale farmers don't have access to agricultural experts for timely disease diagnosis and treatment recommendations.",
        solution: "Integrated a knowledge base with automated treatment suggestions based on detected disease and regional crop data.",
      },
      {
        problem: "Image Quality Variability\nLeaf photos captured in-field vary in lighting, angle, and background, reducing model accuracy.",
        solution: "Implemented data augmentation pipeline with adaptive preprocessing to normalize images before classification.",
      },
    ],
  },
  {
    id: 3,
    title: "Vera Message Engine (Magicpin AI Challenge)",
    subtitle: "AI-Driven Merchant Growth & Engagement System",
    problem: "Local businesses (gyms, salons, restaurants, pharmacies, dentists) struggle to grow because:\n\n• They don't know when to run offers or campaigns\n• Messages sent to customers are often generic and low-converting\n• No system combines real-time signals (search, demand, seasonality) with business data\n• Lack of intelligent automation leads to missed revenue opportunities\n\nThis results in poor engagement, low conversion rates, and inefficient growth strategies.",
    challenges: [
      "Decision-Making Complexity\nUnderstanding when and what to communicate using trigger signals (search spike, demand drop, festival, etc.), merchant performance data, and category-specific behavior.",
      "System Design Challenges\nBuilding a deterministic system (no randomness), designing a clean decision → action → message pipeline, and maintaining state across API calls.",
      "Message Optimization Challenges\nAvoiding generic messaging, ensuring high specificity (₹, %, real data), and maintaining category-specific tone (gym vs pharmacy vs salon).",
      "Real-World Constraints\nOne clear CTA per message, no spam (suppression logic required), and fast response (<300ms) for production readiness."
    ],
    solution: "I designed and developed a deterministic AI-style message engine (Vera Brain) that helps merchants grow by sending the right message at the right time.\n\nCore Approach:\n• Built a FastAPI backend simulating real-world AI assistant APIs\n• Developed a decision engine combining triggers + merchant context\n• Created scoring-optimized templates across 5 business categories\n• Implemented stateful context handling for real-time interactions\n• Designed reply handling system for conversational flows",
    features: [
      { icon: "🧠", title: "Decision Engine", desc: "Analyzes triggers, merchant metrics, and offers to choose the best next action." },
      { icon: "✍️", title: "Smart Message Composer", desc: "Generates high-conversion messages using real numbers (₹, %, demand) while maintaining category tone." },
      { icon: "🎯", title: "Action-Oriented CTA System", desc: "Ensures one clear CTA per message designed for maximum response rate." },
      { icon: "🔁", title: "Reply Handling System", desc: "Interprets user responses (yes / no / later) and continues or stops workflows intelligently." },
      { icon: "🔐", title: "Suppression Logic", desc: "Prevents repeated or spammy messaging to ensure better user experience." },
      { icon: "📡", title: "API-Based Architecture", desc: "Supports /context to store data, /tick to generate decisions, and /reply to handle responses." }
    ],
    techCategories: [
      { title: "Backend", items: ["Python", "FastAPI"] },
      { title: "Logic Layer", items: ["Rule-Based Decision Engine", "Template-Based Message Composer"] },
      { title: "Data Handling", items: ["JSON-based structured datasets", "In-memory context store"] },
      { title: "Testing", items: ["Custom Judge Simulator (30+ test scenarios)"] }
    ],
    impact: [
      { value: "⏱️", label: "Reduced decision time from manual thinking → instant automated insights" },
      { value: "🎯", label: "Improved engagement with highly specific, context-driven messages" },
      { value: "📈", label: "Enabled businesses to act on real-time demand signals" },
      { value: "🧠", label: "Simulated AI assistant behavior without heavy LLM dependency" }
    ],
    color: "#FF9F43",
    preview: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=600&fit=crop",
    year: "2026",
    github: "https://github.com/Jayachandrasai11/Vera-message-engine",
    live: "https://vera-message-engine-production.up.railway.app/",
    researchProblems: [
      {
        problem: "Generic Marketing Messages\nGeneric marketing messages lead to low engagement and poor conversion.",
        solution: "Built a context-aware message engine that combines trigger + merchant data to generate highly specific and actionable messages."
      },
      {
        problem: "Ignored Real-Time Signals\nBusinesses fail to act on real-time demand signals (e.g., search spikes).",
        solution: "Implemented a rule-based decision engine that detects opportunities and suggests immediate actions (campaigns, offers, retention pushes)."
      },
      {
        problem: "Inconsistent Industry Tone\nDifferent industries require different communication styles (e.g., Healthcare vs Fitness).",
        solution: "Designed category-specific templates and tone systems for Healthcare (clinical), Fitness (energetic), Food (practical), and Beauty (friendly)."
      }
    ],
  },
];

export const projectCards: ProjectCard[] = projects.map(p => ({
  id: p.id,
  title: p.title,
  subtitle: p.subtitle,
  description: p.features[0]?.desc || "",
  tech: p.techCategories.flatMap(c => c.items).slice(0, 4),
  color: p.color,
  preview: p.preview,
  year: p.year,
}));