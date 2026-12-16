import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import Hero from './sections/Hero/Hero'
import About from './sections/About/About'
import Services from './sections/Services/Services'
import Training from './sections/Training/Training'
import WhyUs from './sections/WhyUs/WhyUs'
import Gallery from './sections/Gallery/Gallery'
import Contact from './sections/Contact/Contact'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Aller au contenu / ???????? ??? ???????</a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Services />
        <Training />
        <WhyUs />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
