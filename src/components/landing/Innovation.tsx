const INNOVATION_AREAS = [
  { title: "Engineering", text: "Exploring the relationship between software, hardware, and engineering systems." },
  { title: "Entrepreneurship", text: "Interested in building products, exploring business opportunities, and transforming ideas into practical solutions." },
  { title: "Community", text: "Connecting with developers, learning from others, and contributing to technology communities." },
  { title: "Innovation", text: "Exploring how technology can address real-world challenges across education, healthcare, and other industries." }
];

export default function Innovation() {
  return (
    <div className="bg-[#0B1F3A] text-white">
      <section className="max-w-6xl mx-auto px-6 py-24">
        <h2 className="text-[clamp(2rem,4vw,2.5rem)] font-extrabold leading-[1.1] tracking-tight max-w-2xl">
          Technology Doesn't Stop at Code.
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-12">
          {INNOVATION_AREAS.map((area) => (
            <div key={area.title} className="border-t border-white/20 pt-4">
              <h3 className="text-lg font-extrabold">{area.title}</h3>
              <p className="text-white/70 text-[15px] mt-2">{area.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}