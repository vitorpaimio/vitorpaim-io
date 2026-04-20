import Image from 'next/image'

const clients = [
  { src: '/clients/logo1.webp', alt: 'Case de sucesso — cliente 1' },
  { src: '/clients/logo2.webp', alt: 'Case de sucesso — cliente 2' },
  { src: '/clients/logo3.webp', alt: 'Case de sucesso — cliente 3' },
  { src: '/clients/logo4.webp', alt: 'Case de sucesso — cliente 4' },
  { src: '/clients/logo5.webp', alt: 'Case de sucesso — cliente 5' },
]

export default function Clients() {
  return (
    <section className="py-16 px-6 border-y border-[var(--border-subtle)]">
      <div className="max-w-5xl mx-auto">
        <p className="text-center text-xs font-mono uppercase tracking-widest text-[var(--foreground-muted)] mb-10">
          Empresas que já automatizaram com Vitor
        </p>

        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
          {clients.map((client, i) => (
            <div
              key={i}
              className="relative h-10 w-32 opacity-50 grayscale transition-hover hover:opacity-100 hover:grayscale-0"
            >
              <Image
                src={client.src}
                alt={client.alt}
                fill
                sizes="128px"
                className="object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
