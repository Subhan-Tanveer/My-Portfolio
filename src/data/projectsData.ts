export interface Project {
  id: string;
  number: string;
  title: string;
  category: string;
  tools: string;
  link?: string;
  image: string;
  extraImages?: string[];
  videos?: { src: string; label: string; sideImage?: string; speed?: number; contain?: boolean }[];
  aiTools?: { icon: string; color: string; name: string; description: string }[];
  howToUse?: { image: string; steps: { icon: string; color: string; title: string; description: string }[] }[];
  overview: string;
  problem: string;
  solution: string;
  techStack: string[];
  highlights: string[];
  client?: { name: string; description: string };
}

const projects: Project[] = [
  {
    id: "autonomous-vehicle",
    number: "01",
    title: "Autonomous Vehicle System",
    category: "AI / Computer Vision",
    tools: "Python, PyTorch, YOLOv8, OpenCV, AirSim, Unreal Engine, PID Control",
    link: "https://github.com/Subhan-Tanveer/Advanced-Level-Autonomous-System",
    image: "/images/AirSim Project Image 1.jpg",
    extraImages: ["/images/AirSim Project 2.png"],
    videos: [
      { src: "/images/AirSim Project Video 1.mp4", label: "Real-Time Object Detection & Depth Estimation" },
      { src: "/images/AirSim Project Video 2.mp4", label: "Autonomous Navigation & PID Control" },
    ],
    overview:
      "This wasn't just another project — it was a full-blown two-week battle to build a production-grade self-driving car system. I wanted to teach a car to think: to see, understand depth, and make real-time decisions. The struggle was real, but seeing it work was absolutely worth every late night.",
    problem:
      "Getting four different AI models (YOLOv8, DeepLabv3+, MiDaS, and custom algorithms) to run in parallel without the system collapsing was the core challenge. I needed all four brains to process data in under 33 milliseconds for real-time safety. On top of that, building a professional-grade PID controller for smooth, precise steering felt like a rocket science project on its own.",
    solution:
      "Built a multiprocessing pipeline to run all four AI models in parallel. Fused 2D object detection with 3D depth data — the car doesn't just see an object, it knows exactly how far away it is. Implemented a PID controller that delivers smooth, precise movements. The result: a modular, production-ready system running flawlessly at 30+ FPS.",
    techStack: ["Python", "PyTorch", "YOLOv8", "DeepLabv3+", "MiDaS", "OpenCV", "AirSim", "Unreal Engine", "Multiprocessing", "PID Control"],
    highlights: [
      "4 AI models running in parallel under 33ms",
      "Real-time 30+ FPS performance",
      "3D depth vision fused with object detection",
      "Professional PID controller for smooth steering",
      "Modular, production-ready architecture",
    ],
  },
  {
    id: "ghl-crm",
    number: "02",
    title: "GHL CRM System",
    category: "CRM / Sales Automation",
    tools: "GoHighLevel, Sales Funnels, CRM Pipelines, Email/SMS/VM Campaigns, Lead Tracking",
    image: "/images/GHL.png",
    aiTools: [
      { icon: "🤖", color: "#7c3aed", name: "AI-Powered Client Management", description: "Built custom AI agents that handle 24/7 appointment booking, client inquiries, and multi-channel communication across website, social media, and SMS platforms." },
      { icon: "📊", color: "#2563eb", name: "Sales Pipeline Architecture", description: "Designed automated lead tracking and conversion systems to monitor prospects from initial inquiry through project consultation and onboarding." },
      { icon: "📧", color: "#059669", name: "Multi-Channel Marketing Automation", description: "Implemented fully automated Email, SMS, Voicemail, and WhatsApp campaign sequences for lead nurturing and client engagement." },
      { icon: "⭐", color: "#d97706", name: "Reputation Management", description: "Automated Google Business Profile review responses and social media comment management to maintain strong online presence." },
      { icon: "📈", color: "#0891b2", name: "Analytics & Reporting", description: "Created real-time tracking dashboards for business metrics, lead performance, and client interaction analytics." },
      { icon: "🚀", color: "#dc2626", name: "Client Onboarding Automation", description: "Streamlined the entire onboarding process, eliminating manual touchpoints while ensuring seamless client experience." },
    ],
    overview:
      "I develop and manage comprehensive GoHighLevel automation systems for UBuildIt construction consultants, streamlining client acquisition, communication, and project management workflows for homeowners acting as their own general contractors.",
    problem:
      "Construction consultants were spending hours manually tracking leads, sending follow-ups, and managing client communication. Every manual touchpoint was a chance for leads to fall through the cracks.",
    solution:
      "Built automated GHL sales funnels, CRM pipelines, and multi-channel outreach sequences. Implemented AI-powered client management, reputation management automation, and real-time analytics dashboards — reducing manual workload so consultants can focus on delivering expert guidance.",
    techStack: ["GoHighLevel", "CRM Pipelines", "Sales Funnels", "Email Automation", "SMS Automation", "Voicemail Drops", "WhatsApp", "Google Business Profile", "Analytics Dashboards"],
    highlights: [
      "Automated lead tracking from inquiry to close",
      "Multi-channel: Email, SMS, VM, WhatsApp sequences",
      "AI agents for 24/7 appointment booking",
      "Automated Google review management",
      "Real-time analytics and ROI dashboards",
      "Zero manual client onboarding process",
    ],
    client: {
      name: "UBuildIt San Diego | Custom Home Builders in San Diego",
      description: "UBuildIt helps homeowners act as their own general contractor by providing expert construction consulting and guidance. Milan serves as a UBuildIt consultant, offering professional planning, budget management, subcontractor coordination, and on-site quality control through 25+ site visits. He guides clients through custom home building and remodeling projects with 24/7 support, helping them save on contractor markups while ensuring quality results.",
    },
  },
  {
    id: "ai-automation",
    number: "03",
    title: "AI Automation Agency",
    category: "AI Automation / CRM",
    tools: "GoHighLevel, Make.com, Zapier, AI Agents, SMS & Email Campaigns",
    link: "https://n8nworkflows.xyz",
    image: "/images/AI Automation Agency Image 1.jpg",
    overview:
      "Built and managed end-to-end AI automation systems for Charley Cash's portfolio of companies — creating AI agents that function as 24/7 virtual employees handling operations, sales, and customer support.",
    problem:
      "Businesses waste massive time on repetitive tasks — answering inquiries, booking appointments, following up on leads, managing reviews. Human teams can't scale this efficiently.",
    solution:
      "Developed autonomous AI agents deployed across SMS, social media, and websites. Built complete sales pipeline architectures, multi-channel marketing campaigns, and automated onboarding flows that run with zero manual intervention.",
    techStack: ["GoHighLevel", "Make.com", "Zapier", "AI Agents", "SMS Automation", "Email Campaigns", "WhatsApp", "Voicemail Drops", "CRM Pipelines"],
    highlights: [
      "24/7 AI agents for customer support & booking",
      "Multi-channel campaigns: Email, SMS, VM, WhatsApp",
      "Automated Google review response system",
      "Sales pipeline architecture for lead conversion",
      "Zero manual intervention onboarding flows",
      "Analytics dashboards for real-time insights",
    ],
  },
  {
    id: "ai-content-generation",
    number: "04",
    title: "AI Content Generation",
    category: "AI / Content Creation",
    tools: "Gemini, Grok, Sora, Veo, Kling AI, AI Thumbnail Generation",
    image: "/images/AI Content Generation.webp",
    videos: [
      { src: "/images/AI Conent Video 1.mp4", label: "AI Generated Video — Example 1", speed: 1, contain: true },
      { src: "/images/AI Content Video Generation 2.mp4", label: "AI Generated Video — Example 2", speed: 1, contain: true },
      { src: "/images/AI Content Video 3.mp4", label: "AI Generated Video — Example 3", speed: 1, contain: true },
    ],
    aiTools: [
      { icon: "✨", color: "#2563eb", name: "Gemini", description: "AI-powered content planning and scripting — turning business goals into structured, compelling video narratives." },
      { icon: "🔍", color: "#7c3aed", name: "Grok", description: "AI content research and ideation — identifying trending topics, hooks, and angles that drive engagement." },
      { icon: "🎬", color: "#dc2626", name: "Sora", description: "OpenAI's video generation tool — producing cinematic, high-quality video content from text prompts." },
      { icon: "🎥", color: "#059669", name: "Veo", description: "Google's AI video generation tool — creating smooth, professional-grade video sequences for any format." },
      { icon: "⚡", color: "#d97706", name: "Kling AI", description: "Advanced AI video generation for dynamic, visually rich content tailored to brand identity." },
      { icon: "🖼️", color: "#0891b2", name: "AI Thumbnail Generation", description: "Eye-catching, click-worthy thumbnails for YouTube, social media posts, and promotional campaigns." },
    ],
    overview:
      "I use multiple cutting-edge AI tools to create professional video content and thumbnails for businesses — delivering the same quality as a full video production team at a fraction of the cost. Already producing social media and promotional content for MDU Homes.",
    problem:
      "Most businesses need consistent, high-quality video content to grow on social media but can't afford traditional video production teams that cost thousands per project. They either post nothing or settle for low-quality content.",
    solution:
      "Leveraging the latest AI video and content tools — Sora, Veo, Kling AI, Gemini, and Grok — to produce short-form reels, long-form videos, promotional ads, and branded thumbnails at scale. Businesses get a full content pipeline without the production overhead.",
    techStack: ["Sora (OpenAI)", "Veo (Google)", "Kling AI", "Gemini", "Grok", "AI Thumbnail Tools"],
    highlights: [
      "Short-form: Instagram Reels, TikTok, YouTube Shorts",
      "Long-form: YouTube videos, promos, explainers",
      "AI thumbnails for YouTube & social media",
      "Business promotional ads & brand awareness content",
      "Already delivering content for MDU Homes",
      "Full content pipeline at a fraction of agency cost",
    ],
    client: {
      name: "MDU Homes",
      description: "Producing social media and promotional video content for MDU Homes — a real estate business leveraging AI-generated content to build brand awareness, engage audiences, and drive consistent growth across Instagram, TikTok, and YouTube.",
    },
  },
  {
    id: "clawdbot",
    number: "05",
    title: "ClawdBot",
    category: "AI / Automation",
    tools: "Claude, GPT, Gemini, Ollama, Telegram, WhatsApp, Whisper, ClickUp, GitHub, Google Workspace",
    image: "/images/ClawdBot.png",
    aiTools: [
      { icon: "🤖", color: "#7c3aed", name: "AI Orchestration Layer", description: "Open source AI orchestration system running 24/7 on a VPS — connects Claude, GPT, Gemini, or local models via Ollama to any messaging platform." },
      { icon: "💻", color: "#2563eb", name: "Computer Control", description: "Opens and controls browsers, runs terminal commands, creates/edits/deletes files, installs software, and takes screen actions autonomously." },
      { icon: "📧", color: "#059669", name: "Email Management", description: "Connects to Gmail, scans and summarizes inbox, filters spam, drafts replies in your tone, sends emails, and handles sponsorship negotiations autonomously." },
      { icon: "👨‍💻", color: "#dc2626", name: "Development & Code", description: "Builds complete websites and apps, deploys to Vercel, reviews GitHub PRs, fixes bugs, clones repos, commits, pushes branches, and checks security vulnerabilities." },
      { icon: "🧠", color: "#d97706", name: "Persistent Memory", description: "Remembers every conversation permanently, builds context about your projects and preferences, accepts PDFs, Google Docs, and Notion pages as input." },
      { icon: "🎬", color: "#0891b2", name: "Content & Marketing", description: "Clips YouTube videos into shorts via Opus Clip, posts to YouTube/Instagram/X/TikTok automatically, schedules content via Blotato, and builds full marketing pipelines." },
      { icon: "📅", color: "#16a34a", name: "Calendar & Scheduling", description: "Creates Google Calendar events, sends meeting invites with Google Meet links, schedules recurring reminders, and manages your daily schedule." },
      { icon: "📊", color: "#9333ea", name: "Project Management", description: "Logs tasks in ClickUp, tracks progress, updates task status automatically, keeps daily priority logs, and sends end-of-day accountability check-ins." },
      { icon: "🔬", color: "#ea580c", name: "Autonomous Research", description: "Browses the web autonomously, pulls real data from GitHub, cross-references documentation, compares features and pricing, and delivers structured reports to Telegram." },
      { icon: "⚙️", color: "#0891b2", name: "Custom Skills System", description: "Install community-built skills or build your own just by describing them. Skills are saved permanently in memory and extend ClawdBot's capabilities indefinitely." },
    ],
    overview:
      "ClawdBot is an open source AI orchestration layer — not just a chatbot. It runs 24/7 on a VPS, connects to Telegram, WhatsApp, Signal, Slack, and Discord, and uses any AI brain (Claude, GPT, Gemini, or local models via Ollama). It has its own identity, communicates both ways, and acts as a true autonomous digital employee.",
    problem:
      "Most AI tools are passive — you open them, ask a question, get an answer, and close them. Businesses and developers need an AI that's always on, proactively handles tasks, manages communication, writes code, and operates across every tool in their stack without constant supervision.",
    solution:
      "Built and deployed ClawdBot as a persistent AI agent running on a VPS — controlling computers, managing emails and calendars, writing and deploying code, handling research, managing social media content pipelines, and integrating with Google Workspace, GitHub, and ClickUp. Fully customizable personality via soul.md and extensible via a custom skills system.",
    techStack: ["Claude / GPT / Gemini", "Ollama (Local Models)", "Telegram Bot API", "OpenAI Whisper", "Google Workspace", "GitHub API", "ClickUp", "Vercel", "Opus Clip", "Blotato", "VPS / Docker"],
    highlights: [
      "24/7 autonomous agent running on VPS",
      "Voice message support via OpenAI Whisper",
      "Full computer control: browser, terminal, files",
      "Email management with autonomous reply drafting",
      "Deploys code to Vercel, manages GitHub PRs",
      "Persistent memory across all conversations",
      "Google Workspace: Gmail, Calendar, Drive, Sheets",
      "Content pipeline: clips, posts, schedules automatically",
      "Custom skills system — extend by just describing",
      "Multi-agent setup with unique personalities per agent",
    ],
  },
  {
    id: "ai-educational-website",
    number: "06",
    title: "AI Educational Website",
    category: "AI / Web Development",
    tools: "React, Python, FastAPI, Gemini API, Framer Motion, HTML, CSS, JS",
    link: "https://subhan-tanveer.github.io/AI-Powered-Educational-Website/",
    image: "/images/Educational Website 1.jpg",
    aiTools: [
      { icon: "💬", color: "#7c3aed", name: "AI Chatbot Assistant", description: "Instant academic support for any subject, available 24/7 to answer student questions." },
      { icon: "📝", color: "#2563eb", name: "Auto Quiz Generator", description: "Paste any text and instantly generate a custom quiz to test your understanding." },
      { icon: "🧠", color: "#059669", name: "AI Homework Helper", description: "Step-by-step explanations for homework problems across all subjects." },
      { icon: "🎤", color: "#dc2626", name: "Voice-to-Text & Text-to-Voice", description: "Speak your questions or listen to answers — full voice interaction support." },
      { icon: "🚀", color: "#d97706", name: "Personalized Learning Paths", description: "AI suggests a custom study roadmap based on your goals and weak areas." },
      { icon: "✍️", color: "#7c3aed", name: "AI Essay Grader", description: "Submit your essay and get detailed feedback on structure, grammar, and content." },
      { icon: "📷", color: "#0891b2", name: "Image & Handwriting Recognition", description: "Upload a photo of handwritten notes or problems and the AI reads and processes them." },
      { icon: "🧾", color: "#16a34a", name: "Smart Content Summarizer", description: "Paste long articles or textbook chapters and get a clean, concise summary instantly." },
      { icon: "💻", color: "#ea580c", name: "Code Explainer", description: "Paste any code snippet and get a plain-English explanation — perfect for programming learners." },
      { icon: "📊", color: "#9333ea", name: "Visual Progress Dashboard", description: "Track your learning activity, quiz scores, and improvement over time in one visual dashboard." },
    ],
    overview:
      "A modern, responsive educational platform integrated with 10 advanced AI tools using the Google Gemini API. Built to enhance the student learning experience by making studying faster, smarter, and more interactive.",
    problem:
      "Traditional educational websites are static and passive. Students need instant help, personalized feedback, and interactive tools — not just text on a screen.",
    solution:
      "Integrated 10 Gemini-powered tools into one platform: AI chatbot, quiz generator, homework helper, essay grader, voice-to-text, image recognition, code explainer, content summarizer, learning path suggestions, and a progress dashboard.",
    techStack: ["React", "Python", "FastAPI", "Google Gemini API", "Framer Motion", "HTML", "CSS", "JavaScript"],
    highlights: [
      "10 AI tools powered by Google Gemini API",
      "AI chatbot for instant academic support",
      "Auto quiz generator from custom text",
      "Voice-to-text & text-to-voice functionality",
      "AI essay grader with detailed feedback",
      "Mobile responsive yellow-themed UI",
    ],
  },
  {
    id: "ai-doctor",
    number: "07",
    title: "AI Doctor Web App",
    category: "Machine Learning / Healthcare",
    tools: "Python, SVM, Random Forest, Gradient Boosting, Streamlit, Pandas",
    link: "https://diseasepredictionmodels.streamlit.app",
    image: "/images/AI Doctor Web App Image.jpg",
    extraImages: ["/images/AI Doctor Web App 3.png", "/images/AI Doctor Web App 2.png"],
    howToUse: [
      { image: "/images/AI Doctor Web App 3.png", steps: [
        { icon: "🩺", color: "#7c3aed", title: "Select Your Symptoms", description: "Choose from a comprehensive list of symptoms you are currently experiencing." },
        { icon: "🤖", color: "#2563eb", title: "AI Predicts the Disease", description: "The AI runs your symptoms through 4 ML models (SVM, Random Forest, Gradient Boosting, K-Neighbors) and predicts the most likely disease." },
        { icon: "⚠️", color: "#dc2626", title: "Precautions", description: "Get a list of practical precautions to manage or prevent the condition from worsening." },
      ]},
      { image: "/images/AI Doctor Web App 2.png", steps: [
        { icon: "💪", color: "#16a34a", title: "Recommended Workouts", description: "Personalized exercise recommendations to promote recovery and overall health." },
        { icon: "🏥", color: "#0891b2", title: "Medication Suggestions", description: "Common treatments and medications associated with the predicted condition." },
        { icon: "🥣", color: "#d97706", title: "Diet Plans", description: "Nutritional guidance and diet plans tailored specifically to your predicted condition." },
      ]},
    ],
    overview:
      "An AI-powered healthcare app that predicts diseases based on user symptoms and provides a full care plan — precautions, workout plans, diet plans, and medication suggestions. Built to make healthcare guidance accessible to everyone.",
    problem:
      "Most people don't have immediate access to medical guidance. Symptoms get ignored or misunderstood, leading to delayed treatment and poor health decisions.",
    solution:
      "Built a multi-model ML system using SVM, Random Forest, Gradient Boosting, and K-Neighbors classifiers. Users input their symptoms and instantly receive a disease prediction along with a complete care plan.",
    techStack: ["Python", "Scikit-learn", "SVM", "Random Forest", "Gradient Boosting", "K-Neighbors", "Pandas", "NumPy", "Streamlit"],
    highlights: [
      "4 ML models for high-accuracy predictions",
      "Full care plan: diet, workout, medication",
      "Simple UI accessible to non-medical users",
      "Real-time predictions from symptom inputs",
      "Deployed live on Streamlit Cloud",
    ],
  },
  {
    id: "2d-to-3d-reconstruction",
    number: "08",
    title: "2D to 3D Object Reconstruction",
    category: "AI / Computer Vision",
    tools: "Python, PyTorch, OpenCV, Deep Learning, 3D Reconstruction",
    link: "https://github.com/Subhan-Tanveer/2D-to-3D-Object-Reconstruction",
    image: "/images/2D-To 3D Object Reconstruction.png",
    extraImages: ["/images/2D-to-3D Object Reconstruction 2.png"],
    videos: [
      { src: "/images/2D-to-3D Object Reconstruction Video.mp4", label: "2D to 3D Reconstruction in Action", sideImage: "/images/2D-to-3D Object Reconstruction4.png" },
    ],
    aiTools: [
      { icon: "🖼️", color: "#2563eb", name: "2D Image Input", description: "Takes a standard 2D image as input — no special equipment or depth sensors required." },
      { icon: "🧠", color: "#7c3aed", name: "Deep Learning Model", description: "A trained neural network analyzes the 2D image and predicts the 3D structure of the object." },
      { icon: "🔬", color: "#059669", name: "Depth Estimation", description: "The model estimates depth and spatial relationships to reconstruct accurate 3D geometry." },
      { icon: "📦", color: "#d97706", name: "3D Model Output", description: "Outputs a full 3D representation of the object that can be visualized and explored from any angle." },
      { icon: "⚡", color: "#dc2626", name: "Real-Time Processing", description: "Optimized pipeline processes images quickly, making reconstruction fast and efficient." },
      { icon: "📊", color: "#0891b2", name: "Visualization", description: "Interactive 3D visualization lets you rotate and inspect the reconstructed object from all angles." },
    ],
    overview:
      "A deep learning system that takes a standard 2D image and reconstructs it into a full 3D object. No depth sensors, no special cameras — just a single image and AI doing the heavy lifting.",
    problem:
      "Creating 3D models traditionally requires expensive equipment, 3D scanners, or manual modeling work. There was no simple way to go from a regular photo to a usable 3D object automatically.",
    solution:
      "Built a deep learning pipeline that analyzes a 2D image, estimates depth and spatial geometry, and reconstructs a full 3D model. The system uses computer vision and neural networks to understand object structure from a single viewpoint.",
    techStack: ["Python", "PyTorch", "OpenCV", "Deep Learning", "3D Reconstruction", "Computer Vision", "NumPy", "Matplotlib"],
    highlights: [
      "Single 2D image to full 3D model",
      "No depth sensors or special equipment needed",
      "Deep learning-based depth estimation",
      "Interactive 3D visualization output",
      "Fast and efficient processing pipeline",
      "Built entirely from scratch with PyTorch",
    ],
  },
];

export default projects;
