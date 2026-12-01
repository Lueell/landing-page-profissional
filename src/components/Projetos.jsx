import { projetos } from '../dados'
import CardProjeto from './CardProjeto'

function Projetos() {
  return (
    <section id="projetos" className="secao secao-clara">
      <div className="container">
        <h2>Projetos</h2>
        <div className="grade">
          {projetos.map((projeto) => (
            <CardProjeto key={projeto.id} projeto={projeto} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projetos
