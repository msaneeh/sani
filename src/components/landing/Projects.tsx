import { PROJECTS } from "../../data/projects";

export default function Projects() {
  return (
    <section id="projects" className="max-w-6xl mx-auto px-6 py-24">
      <h2 className="text-[clamp(2rem,4vw,2.5rem)] font-extrabold text-[#0B1F3A] leading-[1.1] tracking-tight">
        Things I've Built.
      </h2>
      <p className="mt-3 max-w-[34rem] text-[#667085]">
        A selection of projects, experiments, and digital products I've contributed to.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
        {PROJECTS.map((project) => (
          <div 
            key={project.slug} 
            className="group block border border-[#E5EAF0] rounded-md overflow-hidden bg-white shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
          >
            {/* Live Preview Area (Aspect Ratio 16/9) */}
            <div className="relative aspect-video bg-[#F5F7FA] border-b border-[#E5EAF0] overflow-hidden">
              <iframe
                src={project.liveLink}
                title={`${project.name} Preview`}
                className="absolute top-0 left-0 w-full h-full border-none pointer-events-none"
                loading="lazy"
                sandbox="allow-scripts allow-same-origin"
              />
              
              {/* Overlay to prevent the iframe from capturing clicks, forcing the user to click the button below */}
              <a 
                href={project.liveLink}
                target="_blank"
                rel="noreferrer"
                className="absolute inset-0 bg-transparent flex items-center justify-center opacity-0 hover:opacity-100 hover:bg-[#0B1F3A]/40 transition-opacity duration-300"
              >
                <span className="bg-white text-[#0B1F3A] px-4 py-2 rounded-md font-semibold text-sm shadow-lg">
                  Visit Live Site &rarr;
                </span>
              </a>
            </div>

            {/* Text Content */}
            <div className="p-6">
              <p className="text-sm text-[#667085]">{project.category}</p>
              <h3 className="text-xl font-extrabold text-[#0B1F3A] mt-1 mb-2">
                {project.name}
              </h3>
              <p className="text-sm text-[#667085]">
                {project.summary}
              </p>
              
              {/* Tech Tags */}
              <ul className="flex flex-wrap gap-2 mt-4">
                {project.tech.map((tech) => (
                  <li 
                    key={tech} 
                    className="border border-[#E5EAF0] bg-[#F5F7FA] rounded text-[13px] font-medium text-[#17365D] px-2.5 py-1"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              {/* Live Link Button */}
              <div className="mt-6">
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center text-sm font-bold text-[#17365D] hover:text-[#0B1F3A] transition-colors"
                >
                  View Live Project
                  <svg className="w-4 h-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}