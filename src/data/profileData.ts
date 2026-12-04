export interface Skill {
  name: string;
  category: 'Languages' | 'AI/ML' | 'Computer Vision' | 'Web Dev' | 'Tools';
  level: number; // 1-5 star or scale
}

export interface Experience {
  role: string;
  company: string;
  duration: string;
  description: string[];
  tags: string[];
}

export interface Education {
  degree: string;
  institution: string;
  duration: string;
  description?: string;
}

export interface Project {
  name: string;
  period: string;
  summary: string;
  tags: string[];
  repoUrl?: string;
  demoUrl?: string;
}

export interface Profile {
  name: string;
  title: string;
  bio: string;
  aboutLong: string;
  avatarUrl: string;
  resumeUrl: string;
  socials: {
    github: string;
    linkedin: string;
    email: string;
  };
  skills: Skill[];
  experience: Experience[];
  education: Education[];
  projects: Project[];
  achievements: string[];
}

export const profileData: Profile = {
  name: "Shoaib Jamadar",
  title: "AI & ML Student | Computer Vision · Multi-Agent AI · Full-Stack",
  bio: "Building computer vision, multi-agent AI, and full-stack systems. Skilled in Python, TypeScript, TensorFlow, PyTorch, OpenCV, and React/Node.js.",
  aboutLong: "I'm an AI & Machine Learning student and former Quantum Computing Research Intern with hands-on experience building computer vision, multi-agent AI, and full-stack systems. Skilled in Python, TypeScript, TensorFlow, PyTorch, OpenCV, and React/Node.js.\n\nI recently built SafeVision, a real-time crime detection system with fine-tuned YOLOv11, classifying violence and weapons from CCTV feeds at 30 FPS. I also built S.T.A.R.E., a driver safety platform; InFrame, a face-recognition attendance system; Air Canvas, a gesture-controlled drawing application using MediaPipe hand tracking, and P.H.O.E.N.I.X., a multi-agent AI desktop assistant with a 4-level hierarchy.\n\nBeyond individual projects, I'm interested in long-term questions around adaptive computing, context-aware AI systems, and software that can learn from and adapt to the people who use it. I'm currently seeking Machine Learning Engineer, AI Engineer, and Computer Vision Engineer roles where I can continue building intelligent systems and contribute to challenging engineering problems.",
  avatarUrl: "/avatar.png",
  resumeUrl: "/Shoaib Jamadar Resume.pdf",
  socials: {
    github: "https://github.com/s7oaib",
    linkedin: "https://www.linkedin.com/in/shoaib-jamadar77/",
    email: "s7oaibjamadar@gmail.com"
  },
  skills: [
    { name: "Python", category: "Languages", level: 3 },
    { name: "Java", category: "Languages", level: 2 },
    { name: "JavaScript", category: "Languages", level: 3 },
    { name: "TypeScript", category: "Languages", level: 3 },
    { name: "TensorFlow", category: "AI/ML", level: 3 },
    { name: "PyTorch", category: "AI/ML", level: 3 },
    { name: "Scikit-learn", category: "AI/ML", level: 2 },
    { name: "Pandas", category: "AI/ML", level: 2 },
    { name: "NumPy", category: "AI/ML", level: 2 },
    { name: "OpenCV", category: "Computer Vision", level: 3 },
    { name: "MediaPipe", category: "Computer Vision", level: 3 },
    { name: "YOLOv8/YOLOv11", category: "Computer Vision", level: 3 },
    { name: "React.js", category: "Web Dev", level: 3 },
    { name: "Next.js", category: "Web Dev", level: 3 },
    { name: "Node.js", category: "Web Dev", level: 2 },
    { name: "FastAPI", category: "Web Dev", level: 3 },
    { name: "Flask", category: "Web Dev", level: 2 },
    { name: "MongoDB", category: "Tools", level: 2 },
    { name: "Supabase", category: "Tools", level: 2 },
    { name: "Docker", category: "Tools", level: 2 },
    { name: "Git", category: "Tools", level: 3 },
    { name: "Google Cloud Platform", category: "Tools", level: 2 }
  ],
  experience: [
    {
      role: "Research Intern - Quantum Computing",
      company: "M R A Gurus Private Limited, Bengaluru",
      duration: "Oct 2025 - Oct 2026",
      description: [
        "Researched and developed Quantum Computing concepts and applications in a 1-year internship program.",
        "Built AI automation pipelines and AI video generation workflows, reducing manual content-production time.",
        "Developed full-stack web applications using React.js and Node.js/Express.js, delivering end-to-end features."
      ],
      tags: ["Python", "React.js", "Node.js", "Quantum Computing"]
    },
    {
      role: "AI & ML Student",
      company: "HKBK College of Engineering, Bengaluru",
      duration: "2023 - 2027",
      description: [
        "B.E. in Artificial Intelligence & Machine Learning, building projects in computer vision, multi-agent AI and full-stack development."
      ],
      tags: ["Python", "Computer Vision", "Full-Stack"]
    }
  ],
  projects: [
    {
      name: "SafeVision",
      period: "2025",
      summary: "Real-time violence and weapon detection on CCTV feeds with fine-tuned YOLOv11, 5-second evidence clips and Telegram alerts.",
      tags: ["Python", "YOLOv11", "OpenCV"],
      repoUrl: "https://github.com/s7oaib/SafeVision"
    },
    {
      name: "P.H.O.E.N.I.X",
      period: "2025 - Ongoing",
      summary: "Voice-activated multi-agent desktop assistant with a 4-level agent hierarchy. In development.",
      tags: ["Python", "LangGraph/AutoGen", "ChromaDB", "Docker"]
    },
    {
      name: "S.T.A.R.E.",
      period: "2026",
      summary: "In-browser drowsiness detection from facial landmarks, with fleet geofencing, offline event sync and PDF compliance logs.",
      tags: ["Next.js", "MediaPipe", "Supabase"],
      repoUrl: "https://github.com/s7oaib/Hollow"
    },
    {
      name: "InFrame",
      period: "2026",
      summary: "Face-recognition classroom attendance with live camera feeds, role-based dashboards and exportable reports.",
      tags: ["React", "FastAPI", "WebSockets"]
    },
    {
      name: "Air Canvas",
      period: "2025",
      summary: "Draw in the air with webcam hand gestures, smoothed with custom Kalman filtering.",
      tags: ["TypeScript", "React", "MediaPipe"],
      repoUrl: "https://github.com/s7oaib/Air-Canvas",
      demoUrl: "https://air-canvas-inky.vercel.app"
    }
  ],
  achievements: [
    "1st Place - Nexora Hackathon, HKBK College of Engineering (Apr 2026)",
    "2nd Place - TechKubik 2026, National Level Project Expo (Nov 2026)",
    "Student Intern, Consultancy Project, HKBK - Certificate and Memento of Appreciation",
    "AI Ambassador, HKBK - Certificate of Appreciation for AI tools training",
    "Google Cloud Generative AI Academy",
    "Cybersecurity 3.0 - Fortinet Training Institute"
  ],
  education: [
    {
      degree: "B.E. - Artificial Intelligence & Machine Learning",
      institution: "HKBK College of Engineering, Bengaluru",
      duration: "2023 - 2027",
      description: "Focused on AI/ML, Computer Vision, and Full-Stack Development."
    }
  ]
};
