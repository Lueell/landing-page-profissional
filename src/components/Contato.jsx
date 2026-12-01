import { contatos } from '../dados'

function Contato() {
  return (
    <section id="contato" className="secao secao-escura">
      <div className="container">
        <h2>Contato</h2>
        <p>Fale comigo por um destes canais:</p>
        <ul className="lista-contatos">
          {contatos.map((contato) => (
            <li key={contato.id}>
              <strong>{contato.nome}: </strong>
              <a href={contato.href} target="_blank" rel="noreferrer">{contato.texto}</a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Contato
