import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import Script from 'next/script'
import './globals.css'
import { getClarityScript } from '@/lib/clarity'

const inter = Inter({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Vitor Paim | Desenvolvedor de Automações',
  description:
    'Especialista em automação de processos e professor na Asimo Academy — maior escola de automação Python do Brasil. Portfólio de projetos de automação com impacto real.',
  keywords: ['automação', 'python', 'n8n', 'agentes ia', 'asimo academy', 'desenvolvedor'],
  authors: [{ name: 'Vitor Paim' }],
  openGraph: {
    title: 'Vitor Paim | Desenvolvedor de Automações',
    description:
      'Especialista em automação de processos e professor na Asimo Academy — maior escola de automação Python do Brasil.',
    url: 'https://vitorpaim.io',
    siteName: 'Vitor Paim',
    locale: 'pt_BR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vitor Paim | Desenvolvedor de Automações',
    description: 'Especialista em automação de processos e professor na Asimo Academy.',
  },
  alternates: {
    canonical: 'https://vitorpaim.io',
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: '16x16' },
    ],
  },
}

const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? ''
const clarityScript = getClarityScript()

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        {/* Dark mode flash prevention — runs before paint */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var stored = localStorage.getItem('vitorpaim-theme');
                  var theme = stored || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
                  if (theme === 'dark') document.documentElement.classList.add('dark');
                } catch(e) {}
              })();
            `,
          }}
        />
        {/* Microsoft Clarity */}
        {clarityScript && (
          <script dangerouslySetInnerHTML={{ __html: clarityScript }} />
        )}
      </head>
      <body className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}>
        {children}

        {/* Google Analytics */}
        {GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_ID}');
              `}
            </Script>
          </>
        )}
      </body>
    </html>
  )
}
