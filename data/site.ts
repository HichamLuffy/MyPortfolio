/**
 * Central place for personal info and links.
 * Every URL can be overridden from .env.local (see .env.example) or edited here directly.
 */
const pick = (value: string | undefined, fallback: string) =>
  value && value.trim() !== "" ? value.trim() : fallback;

export const site = {
  name: "Hicham Fhad",
  shortName: "Hicham",
  initials: "HF",
  role: "Software Engineering Student & Frontend / UI Designer",
  location: "Khouribga, Morocco",
  school: "1337 Khouribga (42 Network)",
  url: pick(process.env.NEXT_PUBLIC_SITE_URL, "https://example.com"),
  email: pick(process.env.NEXT_PUBLIC_EMAIL, "hichamfhad@gmail.com"),
  github: pick(process.env.NEXT_PUBLIC_GITHUB_URL, "https://github.com/HichamLuffy"),
  // Placeholder: replace with your real LinkedIn URL (here or in .env.local).
  linkedin: pick(process.env.NEXT_PUBLIC_LINKEDIN_URL, "https://www.linkedin.com/in/your-handle"),
  availability: "Open to internships",
  description:
    "Hicham Fhad is a software engineering student at 1337 and a frontend / UI designer. Full-stack web apps, systems programming in C and C++, and interface design in Figma.",
} as const;

export const nav = [
  { id: "work", label: "Work" },
  { id: "leadership", label: "Leadership" },
  { id: "skills", label: "Skills" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const;

/**
 * Profile photo: drop a file at public/images/profile.jpg (or .webp / .png) and it is used
 * automatically. Until then the hero shows the designed placeholder.
 */
export const profileImageCandidates = ["profile.jpg", "profile.jpeg", "profile.webp", "profile.png"];
