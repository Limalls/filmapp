import filmes from '../data/filmes'
import CartaoFilme from './CartaoFilme'

function PaginaFilmes() {
  return (
    <div className="flex flex-wrap gap-4 justify-center">
      {filmes.map((filme) => (
        <CartaoFilme key={filme.id} filme={filme} mostrarAno={true} />
      ))}
    </div>
  )
}

export default PaginaFilmes
