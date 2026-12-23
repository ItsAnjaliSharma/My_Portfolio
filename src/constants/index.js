import project1 from "../assets/projects/langchain.png";
import project2 from "../assets/projects/vidyalaya.png";
import project3 from "../assets/projects/consultancy.png";
import project4 from "../assets/projects/blog.png";

export const HERO_ROLES = [
  "Full-Stack Software Developer",
  "AI & LangChain Builder",
  "React & Next.js Specialist",
  "Backend & Cloud Architect",
];

export const HERO_CONTENT = `I am a driven Full-Stack Software Developer dedicated to crafting high-performance, scalable web applications. Based in Bareilly, India, I combine expertise in React, Next.js, Node.js, and PHP with Generative AI and cloud-native tooling to build intuitive user experiences and reliable backend systems.`;

export const ABOUT_TEXT = `With a solid foundation in modern web technologies and a focus on scalability, I bridge the gap between creative design and technical excellence. My journey in software development is fueled by continuous learning and a desire to build tools that make a real-world impact. From architecting database schemas and REST APIs to crafting responsive front-end interfaces, I care deeply about clean, maintainable code. I specialize in full-stack development with cloud deployment (Google Cloud Run, Vercel, Firebase), AI integration (Gemini API, LangChain), and scalable system architectures.`;

export const ABOUT_HIGHLIGHTS = [
  {
    title: "Full-Stack Engineering",
    description: "End-to-end web apps with React, Next.js, Node.js, Express, PHP, MySQL & MongoDB.",
  },
  {
    title: "AI & LLM Integration",
    description: "Hands-on with LangChain, OpenAI, Google Gemini API, embeddings, and AI agents.",
  },
  {
    title: "Cloud & Scalability",
    description: "Production deployments on Google Cloud Run, Vercel, Firebase, and Docker workflows.",
  },
];

export const PROFILE_HIGHLIGHTS = {
  github: {
    platform: "GitHub",
    handle: "@ItsAnjaliSharma",
    url: "https://github.com/ItsAnjaliSharma",
    headline: "Open-Source & Code Highlights",
    summary:
      "Showcasing full-stack builds, Python LLM experiments, Laravel/Redis debugging insights, and active participation in GitHub Copilot & tooling discussions.",
    featuredSkills: [
      "React.js",
      "Next.js",
      "TypeScript",
      "Node.js",
      "Python",
      "LangChain",
      "PHP / Laravel",
      "Redis",
      "MongoDB",
      "Git & GitHub",
    ],
  },
  linkedin: {
    platform: "LinkedIn",
    handle: "Anjali Sharma",
    url: "https://www.linkedin.com/in/anjali-sharma-746587259",
    headline: "Professional & Domain Expertise",
    summary:
      "Delivering production web platforms and hospital/education workflow systems across cross-functional engineering teams with clean, modular architecture.",
    featuredSkills: [
      "Full-Stack Development",
      "REST APIs",
      "MySQL",
      "Express.js",
      "Tailwind CSS",
      "Firebase",
      "Google Cloud Run",
      "Vercel",
      "Docker",
      "System Design",
    ],
  },
};

export const SKILLS = [
  {
    category: "Frontend Engineering",
    source: ["GitHub", "LinkedIn"],
    filterKey: "linkedin",
    technologies: ["React.js", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML5", "CSS3", "Vite"],
  },
  {
    category: "Backend & APIs",
    source: ["GitHub", "LinkedIn"],
    filterKey: "github",
    technologies: ["Node.js", "Express.js", "PHP", "Laravel", "Python", "REST APIs", "Firebase", "Redis"],
  },
  {
    category: "Databases & Storage",
    source: ["LinkedIn"],
    filterKey: "linkedin",
    technologies: ["MongoDB", "MySQL", "Cloud Firestore", "Google Sheets API"],
  },
  {
    category: "AI & Generative LLM",
    source: ["GitHub"],
    filterKey: "ai",
    technologies: ["LangChain", "OpenAI", "Google Gemini API", "Hugging Face", "Embeddings", "AI Agents"],
  },
  {
    category: "Cloud, DevOps & Tools",
    source: ["GitHub", "LinkedIn"],
    filterKey: "ai",
    technologies: ["Git & GitHub", "Google Cloud Platform", "Google Cloud Run", "Vercel", "Docker", "Postman"],
  },
  {
    category: "Domain Specializations",
    source: ["LinkedIn"],
    filterKey: "linkedin",
    technologies: [
      "Full-Stack Development",
      "Hospital Workflow Systems (SIHIMS)",
      "School Management Portals",
      "E-commerce Solutions",
      "Blog Platforms",
      "Consultancy Portals",
    ],
  },
];

export const EXPERIENCES = [
  {
    year: "Nov 2025 – Present",
    role: "Software Developer",
    company: "TISHHA Consultants LLP",
    description:
      "Developing and maintaining high-performance web applications with a focus on clean, modular code. Collaborating with cross-functional teams to design and implement features, optimize system stability, and handle end-to-end full-stack development tasks.",
    technologies: ["Node.js", "Express.js", "React.js", "Next.js", "PHP", "MySQL"],
  },
  {
    year: "June 2024 – Nov 2025",
    role: "Full Stack Web Developer",
    company: "Sheel Infotech Private Limited",
    description:
      "Built and maintained robust back-end systems and user-centric front-end applications. Key contributor to SIHIMS, implementing features for hospital workflows and ensuring quality through rigorous debugging and code reviews.",
    technologies: ["JavaScript", "React.js", "Node.js", "Next.js", "PHP", "MySQL"],
  },
];

export const PROJECTS = [
  {
    title: "LangchainPython",
    image: project1,
    tag: "AI / LLM",
    description:
      "A comprehensive exploration of LLMs and the LangChain framework, implementing chains, memory, embeddings, and a custom Q&A Bot.",
    technologies: ["Python", "LangChain", "OpenAI", "Hugging Face"],
    link: "https://github.com/ItsAnjaliSharma",
  },
  {
    title: "Vidyalaya",
    image: project2,
    tag: "EdTech Platform",
    description:
      "An advanced school management portal built with Next.js and TypeScript, featuring a seamless user interface and robust cloud data management.",
    technologies: ["Next.js", "TypeScript", "Vercel", "Firebase"],
    link: "https://github.com/ItsAnjaliSharma",
  },
  {
    title: "IT Consultancy Site",
    image: project3,
    tag: "Web App",
    description:
      "A dynamic consultancy website that pulls and displays real-time data from Google Sheets, engineered for fast performance and clean UX.",
    technologies: ["Vite", "JavaScript", "Tailwind CSS", "Google Sheets API"],
    link: "https://github.com/ItsAnjaliSharma",
  },
  {
    title: "Full-Stack Blog App",
    image: project4,
    tag: "MERN Stack",
    description:
      "A feature-rich blogging platform with separate frontend and backend services, implementing secure user authentication and rich text editing.",
    technologies: ["React", "Node.js", "TypeScript", "Express", "MongoDB"],
    link: "https://github.com/ItsAnjaliSharma",
  },
];

export const CONTACT = {
  address: "Bareilly, Uttar Pradesh, India",
  phone: "+91 8218468090",
  email: "anjalisharma243001@gmail.com",
  github: "https://github.com/ItsAnjaliSharma",
  linkedin: "https://www.linkedin.com/in/anjali-sharma-746587259",
  twitter: "https://x.com/anjali70637",
  instagram: "https://www.instagram.com/anji.sharma.24",
  facebook: "https://www.facebook.com/profile.php?id=100027666734646",
};
