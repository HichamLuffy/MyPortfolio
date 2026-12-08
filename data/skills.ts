export type SkillGroup = {
  id: string;
  title: string;
  evidence: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend",
    evidence: "Waypoint trip pages, modals and forms; this portfolio.",
    items: ["React", "Next.js", "TypeScript", "JavaScript", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    id: "design",
    title: "Design",
    evidence: "Figma files for Waypoint and the coffee shop site; club visuals.",
    items: ["Figma", "UI/UX design", "Visual design", "Graphic design", "Photoshop", "Illustrator"],
  },
  {
    id: "backend",
    title: "Backend",
    evidence: "Waypoint API: Trips domain, permissions, invitations.",
    items: ["Python", "FastAPI", "REST APIs", "WebSockets", "JWT authentication"],
  },
  {
    id: "data",
    title: "Databases & infrastructure",
    evidence: "Waypoint and Inception: containers, TLS, migrations.",
    items: ["PostgreSQL", "SQLModel", "Alembic", "Redis", "Docker", "Docker Compose", "Nginx"],
  },
  {
    id: "systems",
    title: "Systems & tools",
    evidence: "webserv, cub3D, so_long.",
    items: ["C", "C++", "Linux / Unix", "TCP/IP & sockets", "Git", "Makefiles"],
  },
];
