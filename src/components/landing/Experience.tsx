const EXPERIENCE_DATA = [
  {
    org: "Ejaztech",
    role: "Frontend Developer",
    dates: "[Edit: dates]", // Remember to update this!
    text: "Contributing to the development of an e-learning platform by building responsive interfaces, dashboards, course experiences, and frontend application features."
  },
  {
    org: "Bendo POS Africa",
    role: "Software Engineering Intern",
    dates: "[Edit: dates]", // Remember to update this!
    text: "Participated in a collaborative software development environment, gaining experience working with an engineering team and contributing to software development activities."
  },
  {
    org: "Google Developer Groups",
    role: "Core Team Member",
    dates: "[Edit: dates]", // Remember to update this!
    text: "Participating in developer community activities, technology learning, collaboration, and knowledge sharing."
  }
];

export default function Experience() {
  return (
    <div id="experience" className="bg-[#F5F7FA]">
      <section className="max-w-6xl mx-auto px-6 py-24">
        <h2 className="text-[clamp(2rem,4vw,2.5rem)] font-extrabold text-[#0B1F3A] leading-[1.1] tracking-tight">
          Experience &amp; Contributions.
        </h2>

        {/* Timeline Container */}
        <ol className="mt-12 border-l border-[#E5EAF0]">
          {EXPERIENCE_DATA.map((item, index) => (
            <li key={index} className="relative pl-8 pb-10 last:pb-0">
              
              {/* Timeline Dot */}
              <span className="absolute left-[-5px] top-2 w-[10px] h-[10px] rounded-full bg-[#0B1F3A]" />
              
              <p className="text-sm text-[#667085] font-medium">{item.dates}</p>
              <h3 className="text-xl font-extrabold text-[#0B1F3A] mt-1">
                {item.role}
              </h3>
              <p className="font-semibold text-[#17365D]">
                {item.org}
              </p>
              <p className="max-w-2xl text-[#667085] text-[15px] mt-2">
                {item.text}
              </p>
              
            </li>
          ))}
        </ol>
        
      </section>
    </div>
  );
}