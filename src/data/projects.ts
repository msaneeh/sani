export interface Project {
  slug: string;
  name: string;
  category: string;
  summary: string;
  tech: string[];
  liveLink: string;
}

export const PROJECTS: Project[] = [
  {
    slug: "ejaztech",
    name: "Ejaztech LMS",
    category: "Education Technology / Web Application",
    summary: "An e-learning platform designed to provide structured online learning experiences through student, tutor, and administrator interfaces.",
    tech: ["React", "JavaScript", "Tailwind CSS", "React Router"],
    liveLink: "https://ejaztechlmsuser.vercel.app/"
  },
  {
    slug: "eeshert-perfumes",
    name: "Eshart Perfumes",
    category: "E-commerce / Business Website",
    summary: "A luxury perfume storefront designed to showcase products, simplify product management, and enable customers to place orders through WhatsApp.",
    tech: ["React", "JavaScript", "Firebase", "Tailwind CSS"],
    liveLink: "https://eshartperfumes.vercel.app/"
  },
  {
    slug: "acadshelf",
    name: "AcadShelf",
    category: "EdTech / Startup Project",
    summary: "An academic resource platform designed to make university course materials and past questions more accessible to students.",
    tech: ["React", "Vite", "Tailwind CSS"], 
    liveLink: "https://acadahelf.vercel.app/" // Note: double-check this URL, it says "acadahelf" instead of "acadshelf"
  },
  {
    slug: "astra-recover",
    name: "Astra Recover",
    category: "HealthTech / Space Technology",
    summary: "A health monitoring and recovery software concept designed to support astronauts during space missions.",
    tech: ["React", "TypeScript", "Tailwind CSS"], 
    liveLink: "https://astra-recover-user.vercel.app/"
  }
];