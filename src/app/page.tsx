import Navigation from '@/components/Navigation'
import Hero from '@/components/Hero'
import Clients from '@/components/Clients'
import Portfolio from '@/components/Portfolio'
import About from '@/components/About'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <Clients />
        <Portfolio />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
