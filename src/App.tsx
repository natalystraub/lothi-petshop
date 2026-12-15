import Contact from './components/Contact'
import Differentials from './components/Differentials'
import Footer from './components/Footer'
import Header from './components/Header'
import About from './components/About'
import Hero from './components/Hero'
import Products from './components/Products'
import Services from './components/Services'
import WhatsAppButton from './components/WhatsAppButton'

/**
 * Monta a página: cabeçalho, as seções na ordem de rolagem e o rodapé.
 *
 * @returns A árvore completa da landing page.
 */
function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
        <Products />
        <Services />
        <Differentials />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}

export default App
