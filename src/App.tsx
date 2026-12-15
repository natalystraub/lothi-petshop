import Header from './components/Header'
import About from './components/About'
import Hero from './components/Hero'

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
      </main>
    </div>
  )
}

export default App
