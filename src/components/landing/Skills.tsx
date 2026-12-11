import { 
  SiHtml5, SiCss, SiJavascript, SiTypescript, SiReact, SiTailwindcss,
  SiReactrouter, SiReacthookform, SiZod, SiAxios, SiLucide,
  SiFirebase, SiNodedotjs, SiGit, SiGithub, SiVite, SiFigma
} from 'react-icons/si';
import { FiCode, FiServer, FiTool, FiLayers } from 'react-icons/fi'; // Added FiLayers as a fallback
import { TbApi } from 'react-icons/tb';

const SKILLS_DATA = [
  {
    title: "Frontend Development",
    icon: <FiCode className="text-xl" />,
    skills: [
      { name: "HTML5", icon: <SiHtml5 className="text-[#E34F26]" /> },
      { name: "CSS3", icon: <SiCss className="text-[#1572B6]" /> }, // Changed to SiCss
      { name: "JavaScript", icon: <SiJavascript className="text-[#F7DF1E]" /> },
      { name: "TypeScript", icon: <SiTypescript className="text-[#3178C6]" /> },
      { name: "React.js", icon: <SiReact className="text-[#61DAFB]" /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss className="text-[#06B6D4]" /> },
    ]
  },
  {
    title: "Libraries & Tools",
    icon: <FiTool className="text-xl" />,
    skills: [
      { name: "React Router", icon: <SiReactrouter className="text-[#CA4245]" /> },
      { name: "React Hook Form", icon: <SiReacthookform className="text-[#EC5990]" /> },
      { name: "Zod", icon: <SiZod className="text-[#3E67B1]" /> },
      { name: "Axios", icon: <SiAxios className="text-[#5A29E4]" /> },
      { name: "Lucide React", icon: <SiLucide className="text-[#F56565]" /> },
      // If SiShadcnui fails, use FiLayers instead
      { name: "shadcn/ui", icon: <FiLayers className="text-[#000000]" /> }, 
    ]
  },
  {
    title: "Backend & Services",
    icon: <FiServer className="text-xl" />,
    skills: [
      { name: "Firebase", icon: <SiFirebase className="text-[#FFCA28]" /> },
      { name: "REST APIs", icon: <TbApi className="text-[#005571]" /> },
      { name: "Node.js (Learning)", icon: <SiNodedotjs className="text-[#339933]" /> },
    ]
  },
  {
    title: "Development Tools",
    icon: <FiTool className="text-xl" />,
    skills: [
      { name: "Git", icon: <SiGit className="text-[#F05032]" /> },
      { name: "GitHub", icon: <SiGithub className="text-[#181717]" /> },
      { name: "VS Code", icon: <FiCode className="text-[#007ACC]" /> }, 
      { name: "Vite", icon: <SiVite className="text-[#646CFF]" /> },
      { name: "Figma", icon: <SiFigma className="text-[#F24E1E]" /> },
    ]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="max-w-6xl mx-auto px-6 py-24">
      <h2 className="text-[clamp(2rem,4vw,2.5rem)] font-extrabold text-[#0B1F3A] leading-[1.1] tracking-tight">
        Tools of My Trade.
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
        {SKILLS_DATA.map((group) => (
          <div key={group.title}>
            {/* Category Title with Icon */}
            <div className="flex items-center gap-2 mb-4">
              <div className="text-[#17365D]">{group.icon}</div>
              <h3 className="text-base font-extrabold text-[#0B1F3A]">
                {group.title}
              </h3>
            </div>

            {/* Skills Tags */}
            <ul className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <li 
                  key={skill.name}
                  className="flex items-center gap-2 border border-[#E5EAF0] bg-[#F5F7FA] rounded-md px-3 py-1.5 text-sm font-medium text-[#17365D] hover:bg-white hover:shadow-sm transition-all duration-200"
                >
                  <span className="text-base">{skill.icon}</span>
                  {skill.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}