type Project = {
  id: string;
  title: string;
  tagline: string;
  description: string;
  tech: string[];
  demo?: string;
  link?: string;
  linkLabel: string;
};

export const projects: Project[] = [
  {
    id: "survey-field-app",
    title: "Survey Field App",
    tagline: "Offline-first mobile survey platform",
    description:
      "A mobile-first distributed survey platform built with Flutter. Features offline-first sync, conflict resolution, and safe concurrent writes with a Node.js/Express backend.",
    tech: ["Flutter", "Node.js", "MySQL", "SQLite", "JWT"],
    link: "https://github.com/Abhisar-else/feild_survey_app",
    linkLabel: "View on GitHub",
  },
  {
    id: "idlequest-rpg",
    title: "IdleQuest RPG",
    tagline: "An idle RPG powered by .NET 8",
    description:
      "An idle RPG game with a .NET 8 backend, featuring character progression, quest systems, and real-time game mechanics.",
    tech: [".NET 8", "C#", "Game Dev", "REST API"],
    link: "https://github.com/Abhisar-else/Idlequest",
    linkLabel: "View on GitHub",
  },
  {
    id: "job-market-analyzer",
    title: "Job Market Analyzer",
    tagline: "Data insights for job seekers",
    description:
      "A Python-based analytical tool that processes and visualizes job market data to identify trends, in-demand skills, and salary insights.",
    tech: ["Python", "Data Analysis", "Pandas", "Visualization"],
    link: "https://github.com/Abhisar-else/Job_Market_Analyizer-",
    linkLabel: "View on GitHub",
  },
  {
    id: "uptoskills-project",
    title: "UptoSkills Project",
    tagline: "Full-stack internship project",
    description:
      "A web development project built during the UptoSkills internship, using modern JavaScript and responsive design principles.",
    tech: ["JavaScript", "HTML/CSS", "Full-Stack", "Responsive"],
    link: "https://github.com/Abhisar-else/uptoskills-project-",
    linkLabel: "View on GitHub",
  },
];
