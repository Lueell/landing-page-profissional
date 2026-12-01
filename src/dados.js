
export const pessoa = {
  nome: 'Lucas Emanuel da Silva Costa',
  titulo: 'Estudante de Técnico em Informática',
  frase: 'Desenvolvo soluções com tecnologia, unindo programação, manutenção de computadores e suporte técnico.',
  cidade: 'Pau dos Ferros - RN',
  ano: 2026,
  foto: '/foto.png',
  fotoAlt: 'Foto de perfil de Lucas Emanuel',
}

export const sobre = {
  texto:
    'Sou estudante do curso Técnico Integrado em Informática do IFRN, Campus Pau dos Ferros, no Rio Grande do Norte. Tenho interesse em desenvolvimento web, programação, hardware e tecnologia. Durante minha formação, venho desenvolvendo projetos utilizando HTML, CSS, JavaScript, React e Python, além de trabalhar com APIs, bancos de dados e infraestrutura de redes. Atualmente, também estou adquirindo experiência profissional por meio de um estágio na área de manutenção de computadores, colocando em prática meus conhecimentos e aprendendo novas habilidades.',
}

export const menu = [
  { id: 1, texto: 'Início', href: '#inicio' },
  { id: 2, texto: 'Sobre', href: '#sobre' },
  { id: 3, texto: 'Serviços', href: '#servicos' },
  { id: 4, texto: 'Habilidades', href: '#habilidades' },
  { id: 5, texto: 'Projetos', href: '#projetos' },
  { id: 6, texto: 'Trajetória', href: '#trajetoria' },
  { id: 7, texto: 'Contato', href: '#contato' },
]

export const servicos = [
  { id: 1, nome: 'Manutenção de Computadores', descricao: 'Conhecimentos em diagnóstico de problemas, manutenção preventiva e corretiva e componentes de hardware.' },
  { id: 2, nome: 'Desenvolvimento Web', descricao: 'Criação de páginas e interfaces utilizando HTML, CSS, JavaScript e React.' },
  { id: 3, nome: 'APIs e Banco de Dados', descricao: 'Desenvolvimento e integração de APIs utilizando Python, FastAPI e SQLite.' },
  { id: 4, nome: 'Infraestrutura de Redes', descricao: 'Conhecimentos em configuração de redes, switches, VLANs e conexões entre dispositivos.' },
]

export const habilidades = [
  { id: 1, grupo: 'Desenvolvimento Web', itens: ['HTML', 'CSS', 'JavaScript', 'React', 'Vite'] },
  { id: 2, grupo: 'Backend e Banco de Dados', itens: ['Python', 'FastAPI', 'SQLite', 'APIs REST'] },
  { id: 3, grupo: 'Hardware e Infraestrutura', itens: ['Manutenção de computadores', 'Diagnóstico de problemas', 'Hardware', 'Redes de computadores', 'VLANs'] },
  { id: 4, grupo: 'Ferramentas e Colaboração', itens: ['Git', 'GitHub', 'Apidog', 'Trabalho em equipe', 'Organização', 'Aprendizado contínuo'] },
]

export const projetos = [
  {
    id: 1,
    nome: 'Rota Escolar Inteligente',
    descricao: 'proposta de sistema digital desenvolvido para melhorar a organização, o acompanhamento e o controle do transporte escolar utilizado pelos estudantes.',
    imagem: '/projeto-1.png',
    alt: 'Ilustração de uma tela de catálogo de filmes',
    tecnologias: ['NFC', 'JS', 'CSS'],
    github: 'https://github.com/Lueell/rota_escolar_inteligente',
    online: '',
  },
  {
    id: 2,
    nome: 'Site dos cursos do campus',
    descricao: 'Site com várias páginas apresentando os cursos técnicos do IFRN Pau dos Ferros.',
    imagem: '/projeto-2.png',
    alt: 'Ilustração de um site com menu e várias páginas',
    tecnologias: ['React', 'React Router', 'CSS'],
    github: 'https://github.com/Lueell/site-cursos-ifrn',
    online: '',
  },
  {
    id: 3,
    nome: 'Achados e Perdidos',
    descricao: 'Sistema de achados e perdidos que consome uma API com Axios.',
    imagem: '/projeto-3.png',
    alt: 'Ilustração de uma tela de lista de objetos perdidos',
    tecnologias: ['React', 'Axios', 'React Router'],
    github: 'https://github.com/Lueell/achados-front',
    online: '',
  },
]

export const trajetoria = [
  { id: 1, ano: '2024', titulo: 'Entrada no curso', descricao: 'Iniciei o Técnico Integrado em Informática no IFRN, Campus Pau dos Ferros, dando os primeiros passos na área de tecnologia.' },
  { id: 2, ano: '2026', titulo: 'Desenvolvimento de projetos', descricao: 'Desenvolvi projetos utilizando JavaScript, React, Vite e outras tecnologias, colocando em prática os conhecimentos adquiridos em sala de aula.' },
  { id: 3, ano: '2026', titulo: 'Início do estágio', descricao: 'Conquistei minha primeira oportunidade profissional por meio de um estágio, começando a aplicar meus conhecimentos e adquirir experiência no mercado de trabalho.' },
  { id: 4, ano: 'Próximos passos', titulo: 'Crescimento profissional', descricao: 'Aprimorar minhas habilidades em desenvolvimento de sistemas, adquirir novas experiências e continuar evoluindo na área de tecnologia.' },
]

export const contatos = [
  { id: 1, nome: 'E-mail', texto: 'lucas.emanuell@gmail.com', href: 'lucas.emanuell@gmail.com' },
  { id: 2, nome: 'LinkedIn', texto: 'linkedin.com/in/Lucas', href: 'https://www.linkedin.com/in/lucas' },
  { id: 3, nome: 'GitHub', texto: 'github.com/lueell', href: 'https://github.com/lueell' },
]
