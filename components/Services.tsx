import React from 'react';
import { motion } from 'framer-motion';
import { Workflow, Bot, Globe, Webhook, ArrowUpRight } from 'lucide-react';
import { cn } from '../utils';

interface ServiceCardProps {
  title: string;
  description: string;
  tags: string[];
  icon: React.ElementType;
  className?: string;
  delay: number;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ title, description, tags, icon: Icon, className, delay }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className={cn(
        "group relative p-8 rounded-3xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] transition-all duration-500 overflow-hidden",
        "hover:border-electricBlue/30 hover:shadow-[0_0_30px_rgba(99,102,241,0.1)]",
        className
      )}
    >
      <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <ArrowUpRight className="text-electricBlue" />
      </div>

      <div className="relative z-10 h-full flex flex-col justify-between">
        <div className="mb-8">
          <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 border border-white/10 group-hover:border-electricBlue/50">
            <Icon className="w-6 h-6 text-gray-300 group-hover:text-electricBlue transition-colors" />
          </div>
          <h3 className="text-2xl font-bold mb-3 font-sans text-white">{title}</h3>
          <p className="text-gray-400 font-mono text-sm leading-relaxed">{description}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          {tags.map((tag, i) => (
            <span key={i} className="text-xs font-mono py-1 px-2 rounded-md bg-white/5 text-gray-500 border border-white/5 group-hover:text-gray-300 group-hover:border-white/10 transition-colors">
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Background Gradient Effect */}
      <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-electricBlue/10 blur-[80px] group-hover:bg-electricBlue/20 transition-all duration-700 rounded-full pointer-events-none" />
    </motion.div>
  );
};

const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-12 md:mb-20">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-electricBlue font-mono text-xs md:text-sm tracking-wider uppercase mb-3 md:mb-4 block"
          >
            02 // O Que Eu Entrego
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold font-sans tracking-tight"
          >
            Não vendo horas. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">
              Vendo Eficiência.
            </span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4 auto-rows-[minmax(280px,auto)] md:auto-rows-[minmax(300px,auto)]">
          {/* Bento Grid Layout */}

          {/* 1. Automação - Large Box (2x2) */}
          <ServiceCard
            title="Automação & Workflow"
            description="Orquestração de processos usando n8n. Conecte seu CRM, WhatsApp e Financeiro para eliminar erro humano e parar de perder tempo."
            tags={['n8n', 'Webhooks', 'API Integration']}
            icon={Workflow}
            className="md:col-span-2 md:row-span-2"
            delay={0.1}
          />

          {/* 2. Web Dev High Performance (1x1) */}
          <ServiceCard
            title="High-Performance Web"
            description="Landing pages e dashboards em Next.js focados em vendas e estabilidade. Nada de sites lentos que perdem clientes."
            tags={['Next.js 14', 'React', 'Tailwind']}
            icon={Globe}
            className="md:col-span-1"
            delay={0.2}
          />

          {/* 3. Agentes de IA (1x1) */}
          <ServiceCard
            title="Agentes de Atendimento"
            description="Bots inteligentes treinados na sua empresa para qualificar leads e responder clientes 24/7, sem reclamar."
            tags={['OpenAI', 'RAG', 'Vector DBs']}
            icon={Bot}
            className="md:col-span-1"
            delay={0.3}
          />

          {/* 4. Integrações (3x1 - Full Width) */}
          <ServiceCard
            title="APIs Customizadas"
            description="Quando o 'nativo' não resolve. Conectores robustos para unir ferramentas isoladas e centralizar seus dados."
            tags={['Node.js', 'REST', 'GraphQL']}
            icon={Webhook}
            className="md:col-span-3"
            delay={0.4}
          />
        </div>
      </div>
    </section>
  );
};

export default Services;