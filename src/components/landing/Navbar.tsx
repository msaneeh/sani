import { useState, useEffect } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';
import { Link, useLocation, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const closeMenu = () => setIsOpen(false);

  // Lock body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Handle smooth scrolling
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
    <>
      {/* 1. MAIN HEADER */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-[#E5EAF0]">
        <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between relative">
          
          {/* Logo */}
          <Link 
            className="font-extrabold text-[#0B1F3A] tracking-tight text-lg" 
            to="/"
            onClick={() => {
              closeMenu();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            SANI ALIYU MUHAMMAD.
          </Link>

          {/* DESKTOP MENU (Hidden on Mobile) */}
          <div className="hidden md:flex items-center gap-8">
            {['Home', 'About', 'Projects', 'Experience', 'Skills', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => handleNavClick(item)}
                className="text-sm font-medium text-[#667085] hover:text-[#0B1F3A] transition-colors duration-200"
              >
                {item}
              </button>
            ))}
            <a
              href="/Sani_Aliyu_Muhammad_Frontend_Dev.pdf" 
              download
              className="px-4 py-2 text-sm font-semibold rounded-md bg-[#0B1F3A] text-white border border-[#0B1F3A] hover:bg-[#17365D] transition-colors duration-200"
            >
              Download CV
            </a>
          </div>

          {/* HAMBURGER BUTTON (Visible on Mobile) */}
          <button
            className="md:hidden text-2xl text-[#0B1F3A] p-2 -mr-2"
            onClick={() => setIsOpen(true)}
            aria-label="Open menu"
          >
            <FiMenu />
          </button>
          
        </nav>
      </header>

      {/* 2. MOBILE OVERLAY & SIDEBAR (Moved outside header to prevent CSS trapping) */}
      <div className="md:hidden">
        {/* Dark Backdrop */}
        <div 
          className={`fixed inset-0 bg-black/50 z-[100] transition-opacity duration-300 ${
            isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
          onClick={closeMenu}
          aria-hidden="true"
        />

        {/* Sidebar Panel */}
        <div
          className={`fixed top-0 right-0 h-[100dvh] w-[280px] bg-white z-[110] shadow-2xl flex flex-col transition-transform duration-300 ease-in-out ${
            isOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {/* Sidebar Header */}
          <div className="flex items-center justify-between px-6 h-16 border-b border-[#E5EAF0] bg-[#F5F7FA]">
            <span className="font-extrabold text-[#0B1F3A]">Menu</span>
            <button
              onClick={closeMenu}
              className="text-2xl text-[#0B1F3A] hover:text-[#17365D] p-2 -mr-2 bg-transparent"
              aria-label="Close menu"
            >
              <FiX />
            </button>
          </div>

          {/* Sidebar Links */}
          <div className="flex flex-col px-6 py-2 overflow-y-auto">
            {['Home', 'About', 'Projects', 'Experience', 'Skills', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => handleNavClick(item)}
                className="text-left w-full py-4 text-base font-medium text-[#667085] hover:text-[#0B1F3A] border-b border-[#E5EAF0] transition-colors duration-200"
              >
                {item}
              </button>
            ))}
            
            <a
              href="/Sani_Aliyu_Muhammad_Frontend_Dev.pdf" 
              download
              className="mt-6 flex justify-center items-center px-4 py-3 text-sm font-semibold rounded-md bg-[#0B1F3A] text-white border border-[#0B1F3A] hover:bg-[#17365D] transition-colors duration-200 w-full"
            >
              Download CV
            </a>
          </div>
        </div>
      </div>
    </>
  );
}