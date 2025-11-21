import React from 'react';
import { motion } from 'framer-motion';
import { Linkedin, Terminal } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-gray-800 to-black border border-white/10 overflow-hidden relative group">
              <div className="absolute inset-0 bg-electricBlue/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <img
                src="/profile.webp"
                alt="Vitor Paim - Desenvolvedor Especialista em Automação e IA"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 select-none"
                draggable="false"
                loading="eager"
                decoding="async"
                fetchpriority="high"
                width="500"
                height="500"
                onDragStart={(e) => e.preventDefault()}
                onContextMenu={(e) => e.preventDefault()}
              />
            </div>
            {/* Decoration */}
            <div className="absolute -z-10 -bottom-6 -right-6 w-full h-full border border-white/5 rounded-2xl" />
          </motion.div>

          <div>
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-electricBlue font-mono text-sm tracking-wider uppercase mb-4 block"
            >
              04 // Quem Sou
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-4xl font-bold font-sans mb-6"
            >
              Engenharia acima de <br />
              <span className="text-gray-500">Hype.</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-gray-400 text-lg leading-relaxed mb-8"
            >
              Não sou "guru" de marketing nem vendedor de curso. Sou desenvolvedor focado em eficiência operacional.
              <br /><br />
              Minha obsessão é tirar o trabalho repetitivo ("trabalho de robô") da mão de humanos criativos. Combino lógica de software robusta com visão de negócios para criar sistemas que não apenas funcionam, mas geram lucro real.
            </motion.p>

            <motion.a
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              href="https://www.linkedin.com/in/vitorpaimio/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-white hover:text-electricBlue transition-colors font-mono border-b border-white/20 hover:border-electricBlue pb-1"
            >
              <Linkedin size={18} />
              Conectar no LinkedIn
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;