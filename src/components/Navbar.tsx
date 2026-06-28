import { useState, useEffect } from 'react';
import { Menu, X, Dumbbell } from 'lucide-react';
import { BUSINESS_DETAILS } from '../data/gymData';

interface NavbarProps {
  onJoinClick: () => void;
}

export default function Navbar({ onJoinClick }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Quick intersection check for active nav links
      const sections = ['home', 'about', 'programs', 'facilities', 'membership', 'gallery', 'testimonials', 'trainers', 'faqs', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Programs', id: 'programs' },
    { name: 'Facilities', id: 'facilities' },
    { name: 'Membership', id: 'membership' },
    { name: 'Gallery', id: 'gallery' },
    { name: 'Testimonials', id: 'testimonials' },
    { name: 'Trainers', id: 'trainers' },
    { name: 'FAQs', id: 'faqs' },
    { name: 'Contact', id: 'contact' },
  ];

  const handleLinkClick = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of sticky navbar
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav
      id="main-nav"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0a0a0a]/95 backdrop-blur-md border-b border-gold-500/20 py-3 shadow-lg shadow-black/40'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div
            className="flex items-center space-x-2 cursor-pointer group"
            onClick={() => handleLinkClick('home')}
          >
            <div className="bg-gradient-to-br from-gold-400 to-gold-600 p-2 rounded-lg flex items-center justify-center shadow-md shadow-gold-500/20 group-hover:scale-105 transition-transform">
              <Dumbbell className="h-6 w-6 text-black" strokeWidth={2.5} />
            </div>
            <div>
              <span className="font-display font-bold text-lg tracking-widest text-white block leading-none">
                THE KINGS
              </span>
              <span className="font-display font-medium text-[10px] tracking-widest text-gold-500 block leading-none mt-0.5">
                GYM • PALAKOLLU
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className={`px-3 py-2 text-xs font-medium tracking-wider uppercase transition-colors duration-200 cursor-pointer ${
                  activeSection === link.id
                    ? 'text-gold-400 font-semibold border-b-2 border-gold-400'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {link.name}
              </button>
            ))}
          </div>

          {/* CTA Join Button */}
          <div className="hidden lg:block">
            <button
              onClick={onJoinClick}
              className="px-5 py-2.5 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-black text-xs font-bold tracking-wider uppercase rounded-md shadow-md shadow-gold-500/10 transition-all hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
            >
              Join Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-gray-400 hover:text-white hover:bg-zinc-900 focus:outline-none transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-[#0d0d0d] border-b border-gold-500/20 shadow-xl overflow-hidden z-40 animate-fade-in">
          <div className="px-4 pt-2 pb-6 space-y-1 sm:px-3 bg-gradient-to-b from-[#0d0d0d] to-[#080808]">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className={`block w-full text-left px-4 py-3 text-sm font-medium tracking-wide uppercase rounded-md transition-colors ${
                  activeSection === link.id
                    ? 'bg-gold-500/10 text-gold-400 border-l-2 border-gold-400'
                    : 'text-gray-300 hover:bg-zinc-900 hover:text-white'
                }`}
              >
                {link.name}
              </button>
            ))}
            <div className="pt-4 px-4">
              <button
                onClick={() => {
                  setIsOpen(false);
                  onJoinClick();
                }}
                className="w-full py-3 bg-gradient-to-r from-gold-500 to-gold-600 text-black text-center text-sm font-bold tracking-wider uppercase rounded-md shadow-lg shadow-gold-500/20"
              >
                Join Now
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
