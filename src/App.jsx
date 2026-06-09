import Header from './components/Header'
import Home from './components/Home'

function App() {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Header />
      <main className="max-w-6xl mx-auto px-4 py-8">
        <Home />
      </main>
    </div>
  )
}

export default App
