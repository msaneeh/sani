import { useState, useEffect } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';
import { Link, useLocation, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const closeMenu = () => setIsOpen(false);

  // Close menu when the route changes
  useEffect(() => {
    closeMenu();
  }, [location.pathname]);

  // Handle smooth scrolling to hash sections
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        requestAnimationFrame(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        });
      }
    }
  }, [location.hash]);

  const handleNavClick = (section: string) => {
    closeMenu();
    const id = section.toLowerCase();

    if (location.pathname === '/') {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        navigate(`/#${id}`, { replace: true });
      }
    } else {
      navigate(`/#${id}`);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-[#E5EAF0]">
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between relative">
        
        {/* Logo */}
        <Link 
          className="font-extrabold text-[#0B1F3A] tracking-tight text-lg z-50" 
          to="/"
          onClick={() => {
            closeMenu();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          SANI ALIYU MUHAMMAD.
        </Link>

        {/* Mobile Hamburger Button (Visible only on small screens) */}
        <button
          className="md:hidden text-2xl text-[#0B1F3A] z-50 p-2 -mr-2"
          onClick={() => setIsOpen(true)}
          aria-label="Open menu"
        >
          <FiMenu />
        </button>

        {/* Dark Backdrop Overlay for Mobile */}
        <div 
          className={`fixed inset-0 bg-black/40 z-40 transition-opacity duration-300 md:hidden ${
            isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
          onClick={closeMenu}
          aria-hidden="true"
        />

        {/* Navigation Links (Desktop Inline / Mobile Sidebar) */}
        <ul
          className={`
            fixed top-0 right-0 h-screen w-[280px] bg-white z-50 flex flex-col pt-6 px-6 shadow-2xl transition-transform duration-300 ease-in-out
            md:static md:h-auto md:w-auto md:bg-transparent md:flex-row md:items-center md:gap-8 md:p-0 md:shadow-none md:translate-x-0
            ${isOpen ? 'translate-x-0' : 'translate-x-full'}
          `}
        >
          {/* Mobile Sidebar Header (Close Button) */}
          <div className="flex items-center justify-between w-full border-b border-[#E5EAF0] pb-4 mb-2 md:hidden">
            <span className="font-extrabold text-[#0B1F3A]">Menu</span>
            <button
              onClick={closeMenu}
              className="text-2xl text-[#0B1F3A] hover:text-[#17365D] p-2 -mr-2"
              aria-label="Close menu"
            >
              <FiX />
            </button>
          </div>

          {/* Links */}
          {['Home', 'About', 'Projects', 'Experience', 'Skills', 'Contact'].map((item) => (
            <li key={item} className="w-full border-b border-[#E5EAF0] md:border-none md:w-auto">
              <button
                onClick={() => handleNavClick(item)}
                className="block text-left w-full py-4 text-base font-medium text-[#667085] hover:text-[#0B1F3A] transition-colors duration-200 md:text-sm md:py-0"
              >
                {item}
              </button>
            </li>
          ))}
          
          {/* Download CV Button */}
          <li className="mt-6 md:mt-0 w-full md:w-auto">
            <a
              href="/Sani_Aliyu_Muhammad_Frontend_Dev.pdf" 
              download
              className="flex justify-center items-center px-4 py-3 text-sm font-semibold rounded-md bg-[#0B1F3A] text-white border border-[#0B1F3A] hover:bg-[#17365D] transition-colors duration-200 w-full md:w-auto md:py-2"
            >
              Download CV
            </a>
          </li>
        </ul>

      </nav>
    </header>
  );
}