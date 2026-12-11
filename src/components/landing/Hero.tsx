export default function Hero() {
  return (
    <section id="home" className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-[1.4fr_1fr] gap-12 items-center py-16 md:py-28">
      
      {/* Text Content */}
      <div>
        <small className="font-bold text-[#17365D] text-sm">
          HELLO, I'M SANI ALIYU MUHAMMAD
        </small>
        
        <h1 className="text-[clamp(2.75rem,7vw,4.5rem)] font-extrabold text-[#0B1F3A] leading-[1.1] tracking-tight my-6">
          Software Engineer &amp; Frontend Developer.
        </h1>
        
        <p className="text-xl font-bold text-[#17365D]">
          Engineering ideas into digital experiences.
        </p>
        
        <p className="max-w-[34rem] mt-4 text-[#667085]">
          I build modern, user-focused web applications and turn ideas into functional digital products. I enjoy solving problems, exploring new technologies, and building products that create meaningful impact.
        </p>

        <div className="flex flex-wrap gap-3 mt-8">
          <a 
            href="#projects" 
            className="inline-flex items-center justify-center px-6 py-3 rounded-md font-semibold bg-[#0B1F3A] text-white border border-[#0B1F3A] hover:bg-[#17365D] transition-colors duration-200"
          >
            Explore My Work
          </a>
          <a 
            href="#contact" 
            className="inline-flex items-center justify-center px-6 py-3 rounded-md font-semibold bg-white text-[#0B1F3A] border border-[#E5EAF0] hover:bg-[#F5F7FA] transition-colors duration-200"
          >
            Let's Connect
          </a>
        </div>

        <p className="mt-8 text-sm text-[#667085] flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#10b981]" aria-hidden="true"></span>
          Open to internships, freelance opportunities and collaborations.
        </p>
      </div>

      {/* Profile Image */}
      <div className="w-full max-w-xs mx-auto md:mx-0 md:max-w-none aspect-[4/5] border border-[#E5EAF0] bg-[#F5F7FA] rounded-md overflow-hidden flex items-center justify-center">
        <img 
          src="/sani.jpg" 
          alt="Sani Aliyu Muhammad" 
          className="w-full h-full object-cover"
        />
      </div>
      
    </section>
  );
}