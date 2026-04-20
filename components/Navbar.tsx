import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, Terminal } from 'lucide-react';
import { cn, WHATSAPP_URL } from '../utils';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Serviços', href: '#services' },
    { name: 'Método', href: '#approach' },
    { name: 'Sobre', href: '#about' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
        isScrolled
          ? "bg-obsidian/70 backdrop-blur-xl border-white/10 py-4"
          : "bg-transparent border-transparent py-8"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 cursor-pointer group">
          <div className="relative">
            <Terminal className="w-7 h-7 md:w-8 md:h-8 text-white group-hover:text-electricBlue transition-colors duration-300" />
            <div className="absolute inset-0 bg-electricBlue/40 blur-lg rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
          <span className="font-mono font-bold text-lg md:text-xl tracking-tighter">VITOR.PAIM</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-mono text-gray-400 hover:text-white transition-colors relative group"
            >
              <span className="relative z-10">{link.name}</span>
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-electricBlue group-hover:w-full transition-all duration-300" />
            </a>
          ))}
          <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="px-6 py-2 bg-white/5 border border-white/10 rounded-full text-sm font-mono hover:bg-white hover:text-black transition-all duration-300 hover:shadow-[0_0_20px_rgba(99,102,241,0.3)]">
            Agendar_Call()
          </a>
        </div>

        {/* Mobile Toggle - Minimum 44px touch target */}
        <button
          className="md:hidden text-white p-2 -mr-2 touch-manipulation min-h-[44px] min-w-[44px] flex items-center justify-center"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden bg-obsidian/95 backdrop-blur-xl border-b border-white/10"
        >
          <div className="px-4 sm:px-6 py-6 flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-base font-mono text-gray-300 hover:text-white py-2 touch-manipulation min-h-[44px] flex items-center"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="text-center w-full py-3 bg-electricBlue/20 border border-electricBlue/50 text-electricBlue font-mono rounded mt-2 touch-manipulation min-h-[44px] flex items-center justify-center"
              onClick={() => setIsOpen(false)}
            >
              Iniciar Projeto
            </a>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;