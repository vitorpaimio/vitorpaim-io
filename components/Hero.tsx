import React from 'react';
import { motion, Variants } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  const container: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const item: Variants = {
    hidden: { y: 50, opacity: 0, filter: 'blur(10px)' },
    show: {
      y: 0,
      opacity: 1,
      filter: 'blur(0px)',
      transition: {
        duration: 1,
        ease: [0.22, 1, 0.36, 1] as [number, number, number, number]
      }
    },
  };

  return (
    <section className="min-h-screen flex items-center relative pt-20 px-4 md:px-0 overflow-hidden">
      {/* Decorative Ambient Glow - Reduced on mobile for performance */}
      <div className="absolute top-1/4 left-1/4 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-electricBlue/10 md:bg-electricBlue/20 rounded-full blur-[80px] md:blur-[120px] mix-blend-screen pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] md:w-[600px] h-[400px] md:h-[600px] bg-cyberPurple/5 md:bg-cyberPurple/10 rounded-full blur-[80px] md:blur-[120px] mix-blend-screen pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full relative z-10">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-5xl"
        >
          <motion.div variants={item} className="flex items-center gap-3 md:gap-4 mb-6 md:mb-8">
            <div className="h-[1px] w-8 md:w-12 bg-electricBlue" />
            <span className="font-mono text-electricBlue tracking-widest uppercase text-xs md:text-sm">
              Status: Disponível para Projetos
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-9xl font-bold font-sans leading-[0.95] md:leading-[0.9] tracking-tighter mb-6 md:mb-8 text-transparent bg-clip-text bg-gradient-to-br from-white via-white to-gray-500"
          >
            MENOS ROTINA. <br />
            <span className="italic font-serif font-light text-white opacity-80">MAIS</span> CRIATIVIDADE.
          </motion.h1>

          <motion.p
            variants={item}
            className="text-lg sm:text-xl md:text-2xl text-gray-400 max-w-2xl font-mono leading-relaxed mb-8 md:mb-12 border-l-2 border-white/10 pl-4 md:pl-6"
          >
            Você não precisa de mais funcionários. Você precisa de sistemas melhores. Transformo rotinas manuais em operações que vendem sozinhas.
          </motion.p>

          <motion.div variants={item} className="flex flex-col sm:flex-row gap-4 md:gap-6">
            <a href="#contact" className="group relative px-6 md:px-8 py-3 md:py-4 bg-white text-black font-mono font-bold overflow-hidden rounded-lg hover:scale-105 transition-transform duration-300 text-center flex justify-center touch-manipulation">
              <div className="absolute inset-0 bg-gradient-to-r from-electricBlue to-cyberPurple opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
              <span className="flex items-center gap-2 md:gap-3 text-sm md:text-base">
                Automatizar Meu Negócio <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
              </span>
            </a>

            <a href="#services" className="px-6 md:px-8 py-3 md:py-4 border border-white/10 text-white font-mono rounded-lg hover:bg-white/5 hover:border-white/30 transition-all duration-300 backdrop-blur-md text-center text-sm md:text-base touch-manipulation">
              Ver Soluções
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ delay: 2, duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50"
      >
        <span className="text-[10px] font-mono uppercase tracking-widest">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent" />
      </motion.div>
    </section>
  );
};

export default Hero;