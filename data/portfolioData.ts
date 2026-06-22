export interface Skill {
  name: string;
  level: number; // 0 to 100 for gauge
}

export interface SkillCategory {
  title: string;
  skills: Skill[];
}

export interface TimelineEvent {
  title: string;
  description: string;
  period: string;
  badge?: string;
}

export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  description: string;
  tech: string[];
  features: string[];
  challenges: {
    problem: string;
    solution: string;
  }[];
  screenshots: {
    title: string;
    url: string;
  }[];
  liveUrl: string;
  githubUrl: string;
  featured?: boolean;
}

export const personalInfo = {
  name: "Zil Sondagar",
  title: "Full Stack Developer",
  tagline: "Building production-ready applications with intelligent AI integrations and sleek, modern user interfaces.",
  intro: "I am a passionate, detail-oriented Full Stack Developer specializing in building high-performance web applications. With expertise spanning robust backend structures, interactive responsive frontends, and AI integrations, I transform complex requirements into intuitive, recruiter-friendly digital experiences.",
  email: "zeelsondagar6323@gmail.com",
  location: "Surat, Gujarat, India",
  github: "https://github.com/zeelsondagar6323",
  linkedin: "https://www.linkedin.com/in/zil-sondagar",
};

export const education = {
  degree: "Bachelor of Computer Applications (BCA)",
  college: "Sutex Bank College of Computer Applications & Science",
  status: "Graduated",
  period: "2023 - 2026",
  details: "Focused on Software Engineering, Object-Oriented Programming, Database Management Systems, and Web Application Architectures."
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend",
    skills: [
      { name: "HTML", level: 95 },
      { name: "CSS", level: 90 },
      { name: "JavaScript", level: 92 },
      { name: "TypeScript", level: 88 },
      { name: "React.js", level: 90 },
      { name: "Next.js", level: 88 },
      { name: "Tailwind CSS", level: 95 }
    ]
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", level: 85 },
      { name: "Express.js", level: 85 },
      { name: "PHP", level: 80 },
      { name: "REST APIs", level: 90 },
      { name: "JWT Authentication", level: 88 }
    ]
  },
  {
    title: "Database & ORM",
    skills: [
      { name: "PostgreSQL", level: 82 },
      { name: "MongoDB", level: 85 },
      { name: "MySQL", level: 80 },
      { name: "Prisma ORM", level: 86 }
    ]
  },
  {
    title: "AI Integration",
    skills: [
      { name: "Gemini API Integration", level: 85 },
      { name: "AI Features Development", level: 80 }
    ]
  },
  {
    title: "Tools & Platforms",
    skills: [
      { name: "Git", level: 90 },
      { name: "GitHub", level: 92 },
      { name: "Vercel", level: 85 },
      { name: "Postman", level: 88 },
      { name: "VS Code", level: 90 }
    ]
  }
];

export const developerTimeline: TimelineEvent[] = [
  {
    title: "Started with HTML, CSS & JavaScript",
    description: "Began my web development journey by learning HTML, CSS, and JavaScript, building responsive websites and understanding core web fundamentals.",
    period: "2023",
    badge: "FOUNDATION"
  },
  {
    title: "Learned PHP & MySQL",
    description: "Expanded into backend development by learning PHP and MySQL, creating dynamic applications and working with relational databases.",
    period: "2024",
    badge: "BACKEND"
  },
  {
    title: "MERN Stack Development",
    description: "Learned React.js, Node.js, Express.js, MongoDB and explored Angular fundamentals while building complete full-stack applications.",
    period: "2025",
    badge: "FULL STACK"
  },
  {
    title: "Internship at Simba",
    description: "Worked on real-world development tasks, collaborated with teams, and gained practical industry experience during my internship at Simba.",
    period: "JAN - FEB 2026",
    badge: "INTERNSHIP"
  },
  {
    title: "Next.js, PostgreSQL & AI",
    description: "Learned Next.js, PostgreSQL, Prisma ORM, and AI integration techniques for building scalable and production-ready applications.",
    period: "MAR - JUN 2026",
    badge: "MODERN STACK"
  },
  {
    title: "Built Smart Issue Tracker",
    description: "Developed an AI-powered Smart Issue Tracker using Next.js, PostgreSQL, Prisma ORM, JWT Authentication, and Gemini AI integration.",
    period: "JUN 2026",
    badge: "FEATURED PROJECT"
  }
];

export const projects: Project[] = [
  {
    id: "smart-issue-tracker",
    title: "Smart Issue Tracker",
    shortDescription: "An intelligent bug tracking and project management tool powered by Gemini AI and PostgreSQL.",
    description: "A premium issue tracking application designed for development teams. The project addresses workspace friction by incorporating Gemini AI to automatically summarize logs, predict ticket category classifications, and score severity ratings in real-time. Secured with modern JWT mechanisms, the backend utilizes Prisma ORM to scale queries across relational tables.",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Prisma ORM", "JWT Authentication", "Gemini AI", "Vercel"],
    features: [
      "AI-Powered Ticket Summaries: Automatically generates condensed, actionable bullet points from raw developer comments.",
      "Smart Classification: Gemini AI reads the issue details and automatically predicts tags (Frontend, Backend, Database, Security).",
      "Dynamic Role Authorization: Custom token middleware dividing workspace visibility for Admin, Developer, and QA Roles.",
      "Real-Time Statistics Dashboard: Visually interactive charts showing open vs. closed issues and severity distributions.",
      "Activity Logs Timeline: Audit trials for project events to track team progress instantly."
    ],
    challenges: [
      {
        problem: "Executing AI-processing during HTTP request cycles caused the database writes to lag, resulting in visual delays on issue submissions.",
        solution: "Decoupled the AI workflow. The system instantly commits the user's issue to PostgreSQL with a 'pending_analysis' flag and releases the HTTP connection. A background Next.js Route Handler is then kicked off asynchronously to call Gemini AI and patch the database state, preventing any user-facing delay."
      },
      {
        problem: "Securing nested client dashboard layouts from illegal route entries while avoiding redundant authentication database lookups.",
        solution: "Configured Next.js Edge Middleware to verify JWT payloads using Jose token signatures. Authorized routes check token claims before rendering React components, keeping security instant and serverless."
      }
    ],
    screenshots: [
      { title: "Dashboard Overview", url: "/projects/dashboard.jpg" },
      { title: "AI Analysis Interface", url: "/projects/ai-analysis.jpg" },
      { title: "Ticket Detail View", url: "/projects/ticket-detail.jpg" }
    ],
    liveUrl: "https://smart-issue-tracker-five.vercel.app",
    githubUrl: "https://github.com/zeelsondagar6323/smart-issue-tracker",
    featured: true
  },
  {
    id: "e-commerce-platform",
    title: "E-Commerce Platform",
    shortDescription: "A fast, fully responsive e-commerce application built on Node.js, Express, and MongoDB.",
    description: "A comprehensive digital commerce store featuring a sleek React frontend and a reliable Express API. Designed to support real-time stock counting, multi-factor item filtering, and customized checkout workflows. Administrators can manage inventories, view live order statuses, and review transactional graphs through a private console.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "REST APIs"],
    features: [
      "Dynamic Search & Catalog filters: Sort by price, ratings, and categories without page reloads.",
      "Persistent Checkout Cart: Auto-saving local shopping carts synced with database records for logged-in users.",
      "Admin Panel console: Upload products, adjust inventory volumes, and update shipping details.",
      "Secure Auth Flow: Session token validation keeping client and API exchanges fully private."
    ],
    challenges: [
      {
        problem: "Simultaneous checkouts causing database inventory quantities to fall below zero when items were sold out.",
        solution: "Implemented MongoDB database-level atomic operations (`$inc` operator with query checks) ensuring inventory decrement processes fail gracefully if quantity constraints are breached."
      }
    ],
    screenshots: [
      { title: "Product Showcase", url: "/projects/shop-home.jpg" },
      { title: "Admin Console", url: "/projects/shop-admin.jpg" }
    ],
    liveUrl: "#",
    githubUrl: "#",
    featured: false
  }
];
