import React, { useState, useEffect } from 'react';
import { Menu, X, Dumbbell } from 'lucide-react';
import { NAV_LINKS } from '../constants';
import Button from './Button';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/95 py-2 shadow-lg border-b border-brand/20' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-4 flex justify-between items-center">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-brand flex items-center justify-center rounded skew-bg group-hover:bg-white transition-colors">
             <Dumbbell className="text-white w-6 h-6 unskew-content group-hover:text-brand" />
          </div>
          <div className="flex flex-col">
            <span className="font-display font-bold text-2xl text-white leading-none tracking-tighter">
              RK <span className="text-brand">FITNESS</span>
            </span>
            <span className="text-[10px] text-gray-400 tracking-widest uppercase">Rangpur</span>
          </div>
        </a>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-sm font-bold uppercase tracking-wider text-gray-300 hover:text-brand transition-colors font-display"
            >
              {link.name}
            </a>
          ))}
          <Button>Join Now</Button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden text-white hover:text-brand transition-colors"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-black/95 z-40 transform transition-transform duration-300 lg:hidden flex flex-col items-center justify-center gap-8 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        {NAV_LINKS.map((link) => (
          <a 
            key={link.name} 
            href={link.href}
            onClick={() => setIsOpen(false)}
            className="text-2xl font-display font-bold uppercase text-white hover:text-brand"
          >
            {link.name}
          </a>
        ))}
        <Button onClick={() => setIsOpen(false)}>Get Started</Button>
      </div>
    </nav>
  );
};

export default Navbar;