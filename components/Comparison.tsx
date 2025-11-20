import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, XCircle } from 'lucide-react';
import { cn } from '../utils';

const Comparison: React.FC = () => {
  return (
    <section id="approach" className="py-32 bg-charcoal/30 border-y border-white/5 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-cyberPurple font-mono text-sm tracking-wider uppercase mb-4 block">03 // Realidade</span>
          <h2 className="text-4xl md:text-6xl font-bold font-sans mb-6">Ficar Parado <span className="italic text-cyberPurple">Custa Caro</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Gerir com planilhas e "feeling" tem data de validade. Profissionalize sua operação.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Old Way */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="p-10 rounded-3xl bg-white/[0.02] border border-white/5 grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
          >
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-3 text-gray-400">
              <XCircle className="text-red-500" />
              Operação Manual
            </h3>
            <ul className="space-y-6 font-mono text-sm text-gray-500">
              <li className="flex gap-4 border-b border-white/5 pb-4">
                <span className="text-red-900 font-bold">01.</span>
                Leads esfriando na caixa de entrada.
              </li>
              <li className="flex gap-4 border-b border-white/5 pb-4">
                <span className="text-red-900 font-bold">02.</span>
                Funcionários copiando e colando dados.
              </li>
              <li className="flex gap-4 border-b border-white/5 pb-4">
                <span className="text-red-900 font-bold">03.</span>
                Informações perdidas em planilhas.
              </li>
              <li className="flex gap-4">
                <span className="text-red-900 font-bold">04.</span>
                Dono preso no operacional diário.
              </li>
            </ul>
          </motion.div>

          {/* AI Way */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="p-10 rounded-3xl bg-gradient-to-b from-white/[0.05] to-transparent border border-cyberPurple/30 relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-cyberPurple/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-3 text-white">
              <CheckCircle2 className="text-acidGreen" />
              Operação Automatizada
            </h3>
            <ul className="space-y-6 font-mono text-sm text-gray-300">
              <li className="flex gap-4 border-b border-white/10 pb-4">
                <span className="text-cyberPurple font-bold">01.</span>
                Atendimento imediato via Agentes de IA.
              </li>
              <li className="flex gap-4 border-b border-white/10 pb-4">
                <span className="text-cyberPurple font-bold">02.</span>
                Processos rodando 24/7 em background.
              </li>
              <li className="flex gap-4 border-b border-white/10 pb-4">
                <span className="text-cyberPurple font-bold">03.</span>
                Dados centralizados e confiáveis.
              </li>
              <li className="flex gap-4">
                <span className="text-cyberPurple font-bold">04.</span>
                Dono focado em estratégia e crescimento.
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Comparison;