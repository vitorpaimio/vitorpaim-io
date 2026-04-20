import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Youtube } from 'lucide-react';
import { WHATSAPP_URL } from '../utils';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="relative bg-black pt-32 pb-10 overflow-hidden">
      {/* Marquee */}
      <div className="absolute top-0 left-0 w-full overflow-hidden py-8 bg-electricBlue/5 border-y border-white/5">
        <motion.div
          className="flex whitespace-nowrap gap-10"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
        >
          {[...Array(4)].map((_, i) => (
            <span key={i} className="text-4xl md:text-6xl font-bold font-sans text-white/10 uppercase tracking-tighter">
              Automação Inteligente • Lucro Real • AI Agents • Vitor Paim •
            </span>
          ))}
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-20">
        <div className="grid md:grid-cols-2 gap-16 mb-20">
          <div>
            <h2 className="text-5xl md:text-7xl font-bold font-sans mb-8 leading-none">
              Vamos Otimizar<br />Sua <span className="text-electricBlue">Operação</span>.
            </h2>
            <p className="text-gray-400 max-w-md font-mono text-sm mb-8">
              Pronto para sair do operacional e focar no que coloca dinheiro no bolso? Agende uma consultoria para desenharmos sua nova infraestrutura.
            </p>
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="inline-block px-8 py-4 bg-white text-black font-bold font-mono rounded hover:bg-gray-200 transition-colors">
              Agendar Consultoria
            </a>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div>
              <h4 className="font-mono text-gray-500 text-sm mb-4">Menu</h4>
              <ul className="space-y-2 text-gray-300 font-sans">
                <li><a href="#" className="hover:text-electricBlue transition-colors">Home</a></li>
                <li><a href="#services" className="hover:text-electricBlue transition-colors">Soluções</a></li>
                <li><a href="#approach" className="hover:text-electricBlue transition-colors">Metodologia</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-mono text-gray-500 text-sm mb-4">Conectar</h4>
              <div className="flex gap-4">
                <a href="https://github.com/vitorpaimio" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all">
                  <Github size={18} />
                </a>
                <a href="https://www.linkedin.com/in/vitorpaimio/" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all">
                  <Linkedin size={18} />
                </a>
                <a href="https://www.youtube.com/@vitorpaim-io" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all">
                  <Youtube size={18} />
                </a>
              </div>
            </div>
            <div className="col-span-2">
              <h4 className="font-mono text-gray-500 text-sm mb-4">Email</h4>
              <a href="mailto:contato@vitorpaim.io" className="text-2xl text-white font-sans hover:text-electricBlue transition-colors">
                hello@vitorpaim.io
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center border-t border-white/10 pt-8 font-mono text-xs text-gray-600">
          <p>© {new Date().getFullYear()} Vitor Paim. All systems nominal.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <span className="text-gray-700">São Paulo, BR</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;