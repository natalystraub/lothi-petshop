import Header from './components/Header'
import About from './components/About'
import Hero from './components/Hero'
import Products from './components/Products'
import Services from './components/Services'

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
        <Products />
        <Services />
      </main>
    </div>
  )
}

export default App
