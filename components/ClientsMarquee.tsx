import React from 'react';

const ClientsMarquee: React.FC = () => {
  const logos = [
    { src: '/clients/logo1.webp', alt: 'Cliente 1' },
    { src: '/clients/logo2.webp', alt: 'Cliente 2' },
    { src: '/clients/logo3.webp', alt: 'Cliente 3' },
    { src: '/clients/logo4.webp', alt: 'Cliente 4' },
    { src: '/clients/logo5.webp', alt: 'Cliente 5' },
  ];

  // Duplicate the array to ensure seamless infinite scrolling
  const repeatedLogos = [...logos, ...logos, ...logos, ...logos];

  return (
    <section className="py-12 border-y border-white/5 bg-black/30 backdrop-blur-sm relative z-20 overflow-hidden">
      <p className="text-center text-xs font-mono text-gray-600 uppercase tracking-widest mb-8">
        Cases
      </p>

      <div className="relative flex overflow-x-hidden group">
        {/* Gradient Masks for smooth fade in/out at edges */}
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-obsidian to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-obsidian to-transparent z-10" />

        <div className="animate-marquee whitespace-nowrap flex items-center gap-16 pl-16">
          {repeatedLogos.map((logo, index) => (
            <div
              key={index}
              className="flex-shrink-0 opacity-40 hover:opacity-100 transition-opacity duration-300 grayscale hover:grayscale-0 cursor-pointer"
            >
              {/* Using img tag as requested to support user's specific paths */}
              <img
                src={logo.src}
                alt={logo.alt}
                className="h-10 md:h-16 w-auto object-contain select-none pointer-events-none"
                draggable="false"
                loading="lazy"
                decoding="async"
                onDragStart={(e) => e.preventDefault()}
                onContextMenu={(e) => e.preventDefault()}
                onError={(e) => {
                  // Fallback styling if image is missing
                  e.currentTarget.style.display = 'none';
                  const parent = e.currentTarget.parentElement;
                  if (parent) {
                    parent.innerText = logo.alt;
                    parent.className = "text-gray-500 font-mono text-sm border border-white/10 px-4 py-2 rounded";
                  }
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientsMarquee;