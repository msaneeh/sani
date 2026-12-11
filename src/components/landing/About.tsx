const highlights = [
  {
    title: "Engineering Mindset",
    description: "Curious about how things work and how engineering solves real problems."
  },
  {
    title: "Product-Oriented Thinking",
    description: "Understanding the product and its users, not only the code."
  },
  {
    title: "Continuous Learning",
    description: "Improving engineering skills and exploring new technologies."
  }
];

export default function About() {
  return (
    <div id="about" className="bg-[#F5F7FA]">
      <section className="max-w-6xl mx-auto px-6 py-24 grid grid-cols-1 md:grid-cols-2 gap-12">
        
        {/* Left Side: Text */}
        <div>
          <h2 className="text-[clamp(2rem,4vw,2.5rem)] font-extrabold text-[#0B1F3A] leading-[1.1] tracking-tight">
            Beyond the Code.
          </h2>
          <div className="mt-4 space-y-4 text-[#667085]">
            <p>
              I'm Sani Aliyu Muhammad, a Software Engineer and Frontend Developer with a background in Mechatronics Engineering at Aliko Dangote University of Science and Technology.
            </p>
            <p>
              My journey into technology is driven by curiosity about how things work and how engineering can solve real-world problems.
            </p>
            <p>
              I focus on frontend development, building responsive and intuitive web applications using modern technologies. Beyond writing code, I enjoy understanding products, exploring new ideas, collaborating with other engineers, and turning concepts into practical solutions.
            </p>
            <p>
              I'm particularly interested in the intersection of software, engineering, entrepreneurship, and technology innovation across Africa.
            </p>
            <p>
              Currently, I'm focused on improving my engineering skills, contributing to meaningful projects, and connecting with people building impactful technology.
            </p>
          </div>
        </div>

        {/* Right Side: Highlight Cards */}
        <ul className="space-y-4">
          {highlights.map((item) => (
            <li 
              key={item.title} 
              className="bg-white border border-[#E5EAF0] rounded-md p-6 shadow-sm"
            >
              <h3 className="text-base font-extrabold text-[#0B1F3A]">
                {item.title}
              </h3>
              <p className="text-sm text-[#667085] mt-1">
                {item.description}
              </p>
            </li>
          ))}
        </ul>

      </section>
    </div>
  );
}