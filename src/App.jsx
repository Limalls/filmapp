import { useState } from 'react'
import PaginaFilmes from './components/PaginaFilmes'
import PaginaSobre from './components/PaginaSobre'
import PaginaContato from './components/PaginaContato'
import Footer from './components/footer'
import filmes from './data/filmes'

function App() {
  const [tela, setTela] = useState('filmes')

  return (
    <div className="max-w-5xl mx-auto p-6 font-sans text-gray-800">
      <header className="text-center mb-8">
        <h1 className="text-4xl font-bold m-0">Cineteca</h1>
        <p className="text-gray-500 mt-1">Minha coleção de filmes</p>
        <p className="text-sm font-bold text-indigo-600 mt-2">
          Total de filmes: {filmes.length}
        </p>
      </header>

      <nav className="flex gap-2 justify-center mb-6">
        <button
          className={
            tela === 'filmes'
              ? 'px-5 py-2 rounded-md text-sm border border-indigo-600 bg-indigo-600 text-white cursor-pointer'
              : 'px-5 py-2 rounded-md text-sm border border-indigo-600 bg-white text-indigo-600 cursor-pointer'
          }
          onClick={() => setTela('filmes')}
        >
          Filmes
        </button>
        <button
          className={
            tela === 'sobre'
              ? 'px-5 py-2 rounded-md text-sm border border-indigo-600 bg-indigo-600 text-white cursor-pointer'
              : 'px-5 py-2 rounded-md text-sm border border-indigo-600 bg-white text-indigo-600 cursor-pointer'
          }
          onClick={() => setTela('sobre')}
        >
          Sobre
        </button>
        <button
          className={
            tela === 'contato'
              ? 'px-5 py-2 rounded-md text-sm border border-indigo-600 bg-indigo-600 text-white cursor-pointer'
              : 'px-5 py-2 rounded-md text-sm border border-indigo-600 bg-white text-indigo-600 cursor-pointer'
          }
          onClick={() => setTela('contato')}
        >
          Contato
        </button>
      </nav>

      {tela === 'filmes' && <PaginaFilmes />}
      {tela === 'sobre' && <PaginaSobre />}
      {tela === 'contato' && <PaginaContato />}

      <Footer />

    </div>
  )
}

export default App
