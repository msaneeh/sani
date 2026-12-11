import { useState, useEffect } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';
import { Link, useLocation, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const closeMenu = () => setIsOpen(false);

  // Smooth scroll logic when navigating to a hash (e.g., /#about)
  useEffect(() => {
    if (location.hash) {
      const element = document.getElementById(location.hash.substring(1));
      if (element) {
        // Slight delay ensures the DOM is fully rendered before scrolling
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, [location]);

  const handleNavClick = (section: string) => {
    closeMenu();
    // If we are already on the home page, scroll smoothly.
    // If not, use navigate to go to the home page with the hash.
    if (location.pathname === '/') {
      const element = document.getElementById(section.toLowerCase());
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        // Optional: update the URL hash without jumping
        window.history.pushState(null, '', `/#${section.toLowerCase()}`);
      }
    } else {
      navigate(`/#${section.toLowerCase()}`);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-[#E5EAF0]">
      <nav className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16 relative" aria-label="Main">
        
        {/* Logo */}
        <Link 
          className="font-extrabold text-[#0B1F3A] tracking-tight z-50" 
          to="/"
          onClick={() => {
            closeMenu();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          SANI ALIYU MUHAMMAD.
        </Link>

        {/* Mobile Menu Button (Hamburger) */}
        <button
          className="block md:hidden bg-transparent border-0 text-2xl cursor-pointer text-[#0B1F3A] z-50"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <FiX /> : <FiMenu />}
        </button>

        {/* Dark Backdrop Overlay (Mobile only) */}
        {isOpen && (
          <div 
            className="fixed inset-0 bg-black/40 md:hidden z-40"
            onClick={closeMenu}
            aria-hidden="true"
          />
        )}

        {/* Navigation Links / Mobile Sidebar */}
        <ul
          className={`
            md:flex md:items-center md:gap-8 md:static md:h-auto md:w-auto md:bg-transparent md:border-none md:shadow-none md:translate-x-0 md:flex-row md:py-0 md:px-0
            fixed top-0 right-0 h-screen w-[250px] bg-white z-50 flex-col items-start pt-24 px-6 shadow-2xl transition-transform duration-300 ease-in-out
            ${isOpen ? 'translate-x-0' : 'translate-x-full'}
          `}
        >
          {['Home', 'About', 'Projects', 'Experience', 'Skills', 'Contact'].map((item) => (
            <li key={item} className="w-full py-3 border-b border-[#E5EAF0] md:border-none md:py-0 md:w-auto">
              <button
                onClick={() => handleNavClick(item)}
                className="block text-left w-full text-base font-medium text-[#667085] hover:text-[#0B1F3A] transition-colors duration-200 md:text-sm"
              >
                {item}
              </button>
            </li>
          ))}
          
          {/* Download CV Button */}
          <li className="w-full mt-6 md:w-auto md:mt-0">
            <a
              className="flex justify-center items-center px-4 py-3 text-sm font-semibold rounded-md bg-[#0B1F3A] text-white border border-[#0B1F3A] hover:bg-[#17365D] transition-colors duration-200 w-full md:w-auto md:py-2"
              href="/Sani_Aliyu_Muhammad_Frontend_Dev.pdf" 
              download
            >
              Download CV
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}