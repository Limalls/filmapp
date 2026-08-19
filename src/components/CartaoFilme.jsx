import { useState } from 'react'

function CartaoFilme({ filme, mostrarAno = true }) {
  const [assistido, setAssistido] = useState(filme.assistido)
  const [curtidas, setCurtidas] = useState(0)

  function alternarAssistido() {
    setAssistido(!assistido)
  }

  function curtir() {
    setCurtidas(curtidas + 1)
  }

  return (
    <div className="w-56 border border-gray-200 rounded-xl p-4 bg-white shadow-sm flex flex-col">
      <h2 className="text-lg font-semibold mb-2">{filme.titulo}</h2>
      <p className="text-gray-600 mb-2">Gênero: {filme.genero}</p>
      <p className="text-gray-600 text-sm mb-2">Diretor: {filme.diretor}</p>

      {mostrarAno && (
        <p className="text-gray-600 mb-2">Ano: {filme.ano}</p>
      )}

      <p className="font-bold mb-4">
        {assistido ? 'Assistido' : 'Não assistido'}
      </p>

      <button
        className="mt-auto px-3 py-2 rounded-md bg-indigo-600 text-white text-sm cursor-pointer hover:bg-indigo-700"
        onClick={alternarAssistido}
      >
        Marcar como {assistido ? 'não assistido' : 'assistido'}
      </button>

      <div className="flex items-center gap-2 mt-2">
        <button
          className="px-3 py-1.5 rounded-md border border-red-500 text-red-500 text-sm cursor-pointer hover:bg-red-500 hover:text-white"
          onClick={curtir}
        >
          Curtir
        </button>
        <span className="text-sm text-gray-500">{curtidas} curtidas</span>
      </div>
    </div>
  )
}

export default CartaoFilme
