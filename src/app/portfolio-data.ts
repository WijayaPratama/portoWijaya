import { Award, Briefcase, GraduationCap, Trophy, Users } from "lucide-react";

export const projects = [
  {
    title: "One Phone, One Table",
    category: "Interactive Web App",
    liveUrl: "https://one-phone-one-table.vercel.app/",
    githubUrl: "https://github.com/WijayaPratama/ONE-PHONE-ONE-TABLE",
    description:
      "A collection of party games for up to 20 people to play together using a single phone. I built it for friends who get together and can't decide what to play.",
    stack: ["React", "TypeScript", "Tailwind CSS", "Vite"],
  },
  {
    title: "AdminFlow — Internal Workflow & Approval Management System",
    category: "Full-Stack Web App",
    liveUrl: "https://admin-flow-gamma.vercel.app/login",
    githubUrl: "https://github.com/WijayaPratama/AdminFlow",
    description:
      "AdminFlow is a full-stack web application designed to help internal teams manage administrative requests, approval processes, task assignments, and progress monitoring in a centralized dashboard. The project simulates a real business workflow where users can submit requests, managers can review and approve them, and teams can track follow-up tasks until completion. This project demonstrates my ability to build an end-to-end web application with authentication, role-based access control, relational database design, CRUD operations, approval logic, task management, dashboard analytics, and responsive user interface design.",
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "PostgreSQL (Neon)",
      "Prisma",
      "Recharts",
      "Vercel",
    ],
  },
  {
    title: "Job Market Intelligence",
    category: "Data Analytics",
    liveUrl:
      "https://job-intelligence-fzxt1h192-wijayapratamas-projects.vercel.app/login",
    githubUrl: "https://github.com/WijayaPratama/Job_Intelligence",
    description:
      "Job Market Intelligence Dashboard is a data analytics project that analyzes job vacancy data to identify in-demand roles, trending skills, salary patterns, and career skill gaps. The project transforms raw job listing data into actionable insights through data cleaning, skill extraction, exploratory data analysis, and interactive dashboard visualization. This project demonstrates my ability to work with real-world datasets, perform data preprocessing, extract insights from unstructured job descriptions, build analytical dashboards, and communicate findings in a clear and practical way.",
    stack: [
      "Next.js",
      "shadcn/ui",
      "Python",
      "PostgreSQL (Supabase)",
      "Pandas",
      "SQL",
      "Prisma",
      "Recharts",
      "Vercel",
    ],
  },
  {
    title: "SIMPRO",
    category: "Sistem Informasi Akademik + Rekomendasi",
    liveUrl: "",
    githubUrl: "https://github.com/WijayaPratama/SIMPRO",
    description:
      "A final project proposal management information system for students, lecturers, and administrators, complete with document upload, approval flow, assignment of supervisors and examiners, proposal title similarity check, and TF-IDF-based supervisor recommendations. In collaboration with WBI Polytechnic University",
    stack: ["Next.js", "Prisma", "SQLite", "TF-IDF"],
  },
  {
    title: "Wijaya AI",
    category: "AI Chatbot Web",
    liveUrl: "",
    githubUrl: "https://github.com/WijayaPratama/WIJAYA-AI",
    description:
      "A local AI chatbot web application built with Next.js and integrated with 9Router through an OpenAI-compatible API. It supports model selection, Markdown-formatted AI responses, local chat history using browser storage, conversation management, import/export history, and light/dark mode. Designed to run locally with a custom Gemini-based AI model through 9Router.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "9Router"],
  },
  {
    title: "Bento Kopi Telkom Bandung",
    category: "Cafe Landing Page",
    liveUrl: "https://landing-page-snowy-nu-13.vercel.app/",
    githubUrl: "https://github.com/WijayaPratama/landingPage",
    description:
      "A modern and premium cafe landing page for Bento Kopi Telkom Bandung built with Next.js. It features a responsive layout, animated hero section, interactive food and drink menu with search, category filtering, pagination, gallery lightbox, Google Maps location section, WhatsApp contact button, SEO metadata, and smooth transitions using Framer Motion.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
  {
    title: "Administrative Document Automation System",
    category: "Data Engineer",
    liveUrl: "https://huggingface.co/spaces/Wijaya14/Implementasi-BKI",
    githubUrl:
      "https://huggingface.co/spaces/Wijaya14/Implementasi-BKI/tree/main",
    description:
      "Develop a web-based administration application to automate the creation of Debit Note, RAB, and Invoice documents in one system.",
    stack: [
      "Python",
      "Gradio",
      "OpenPyXL",
      "Python-docx",
      "Pandas",
      "MongoDB",
      "HuggingFace",
    ],
  },
];

export const publications = [
  {
    title:
      "Multimodal Deep Learning for Dermatological Diagnosis: Integrating Clinical Metadata and Visual Features",
    authors: ["Wijaya Pratama", "Putu Harry Gunawan"],
    conference:
      "International Conference on Data Science and Its Applications (ICoDSA)",
    year: 2026,
    summary:
      "Explores how a deep learning model can combine clinical metadata with image features for dermatological diagnosis.",
    url: "https://ieeexplore.ieee.org/document/11754602",
  },
  {
    title:
      "Interpretable Diabetic Retinopathy Severity Classification Using GhostNetV3 and Grad-CAM Visualization",
    authors: [
      "Muhammad Sulthan Zaki",
      "Wijaya Pratama",
      "Mahmud Dwi Sulistiyo",
    ],
    conference:
      "IEEE International Conference on Artificial Intelligence and Mechatronics Systems (AIMS)",
    year: 2026,
    summary:
      "Uses GhostNetV3 to classify diabetic retinopathy severity and Grad-CAM to highlight image regions that influence the predictions.",
    url: "https://ieeexplore.ieee.org/document/11712682",
  },
];

export const courses = [
  {
    title: "FullStack Web",
    image: "/projects/assets/1.jpg",
  },
  {
    title: "AI ENGINEER",
    image: "/projects/assets/2.jpg",
  },
  {
    title: "Data Analyst",
    image: "/projects/assets/3.jpg",
  },
  {
    title: "Data Scientist",
    image: "/projects/assets/4.jpg",
  },
];

export const achievements = [
  {
    title: "First Place, SAUVC China",
    subtitle: "International Competition · 2026",
    icon: Trophy,
  },
  {
    title: "Finalist, SAUVC Singapore",
    subtitle: "International Competition · 2025",
    icon: Award,
  },
  {
    title: "Top 20 Outstanding Students",
    subtitle: "Student Affairs · 2024",
    icon: Trophy,
  },
  {
    title: "National Finalist, KKI",
    subtitle: "Indonesian Ship Contest · 2024",
    icon: Award,
  },
  {
    title: "National Finalist, KRI",
    subtitle: "Indonesian Robot Contest · 2024",
    icon: Award,
  },
  {
    title: "Third Place, KRI Regional Round",
    subtitle: "Indonesian Robot Contest · 2024",
    icon: Trophy,
  },
];

export const aboutCards = [
  {
    icon: GraduationCap,
    title: "Informatics Student",
    description:
      "Undergraduate Informatics student at Telkom University with a GPA of 3.76/4.00, focusing on software development, data, and AI.",
  },
  {
    icon: Users,
    title: "Robotics Leadership",
    description:
      "Division Head at the SAS Robotics Laboratory, leading the planning, development, and testing of underwater robots.",
  },
  {
    icon: Briefcase,
    title: "Practical Web Experience",
    description:
      "Developed a web-based administrative application to automate Debit Notes, Cost Estimates (RAB), and Invoices during an internship at BKI.",
  },
];
