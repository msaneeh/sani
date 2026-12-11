import { FiLinkedin, FiGithub, FiMail } from 'react-icons/fi';
import { SOCIAL_LINKS } from '../../data/links';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E5EAF0] bg-[#F5F7FA] text-sm text-[#667085]">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        
        {/* Left: Branding */}
        <div>
          <p className="font-extrabold text-[#0B1F3A] text-base">Sani Aliyu Muhammad</p>
          <p className="mt-1">Software Engineer &amp; Frontend Developer</p>
        </div>

        {/* Center: Social Links */}
        <div className="flex items-center gap-6 text-lg">
          <a 
            href={SOCIAL_LINKS.linkedin} 
            target="_blank" 
            rel="noreferrer" 
            className="hover:text-[#0B1F3A] transition-colors"
            aria-label="LinkedIn"
          >
            <FiLinkedin />
          </a>
          <a 
            href={SOCIAL_LINKS.github} 
            target="_blank" 
            rel="noreferrer" 
            className="hover:text-[#0B1F3A] transition-colors"
            aria-label="GitHub"
          >
            <FiGithub />
          </a>
          <a 
            href={`mailto:${SOCIAL_LINKS.email}`} 
            className="hover:text-[#0B1F3A] transition-colors"
            aria-label="Email"
          >
            <FiMail />
          </a>
        </div>

        {/* Right: Copyright */}
        <div className="text-left md:text-right">
          <p>Designed and built with purpose.</p>
          <p className="mt-1">&copy; {currentYear} Sani Aliyu Muhammad</p>
        </div>

      </div>
    </footer>
  );
}