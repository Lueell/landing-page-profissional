import { pessoa } from '../dados'

function Inicio() {
  return (
    <section id="inicio" className="inicio">
      <div className="container inicio-conteudo">
        <div className="inicio-texto">
          <p className="inicio-titulo">{pessoa.titulo}</p>
          <h1>{pessoa.nome}</h1>
          <p className="inicio-frase">{pessoa.frase}</p>
          <div className="botoes">
            <a href="#projetos" className="botao botao-principal">Ver projetos</a>
            <a href="#contato" className="botao botao-secundario">Entrar em contato</a>
          </div>
        </div>
        <img className="inicio-foto" src={pessoa.foto} alt={pessoa.fotoAlt} />
      </div>
    </section>
  )
}

export default Inicio
