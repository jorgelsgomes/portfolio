import React from 'react';
import '../App.css';
import Header from '../Components/Header.jsx';
import fotoPerfil from "../imagens/perfil.png";


const projetos = [
    {
        id: 'mapa',
        categoria: 'Geoprocessamento',
        nome: 'Maps Pragas',
        descricao: 'Protótipo de visualização geoespacial com imagens de satélite, delimitação da área de monitoramento e mapa de calor de ocorrências.',
        tecnologias: ['JavaScript', 'OpenLayers', 'Vite'],
        repositorio: 'https://github.com/jorgelsgomes/maps-pragas',
    },
    {
        id: 'radar',
        categoria: 'Comparador web',
        nome: 'Radar Elétrico',
        descricao: 'Comparador de carros 100% elétricos com filtros, fichas lado a lado e simulação de IPVA por estado. Projeto desenvolvido com assistência de IA.',
        tecnologias: ['JavaScript', 'HTML', 'CSS'],
        repositorio: 'https://github.com/jorgelsgomes/comparador-eletricos',
        demonstracao: 'https://jorgelsgomes.github.io/comparador-eletricos/',
    },
    {
        id: 'teclado',
        categoria: 'Automação para Windows',
        nome: 'Gerador AutoHotkey',
        descricao: 'Configurador visual com simulador e geração de scripts AutoHotkey v2 para automatizar a exibição do teclado virtual.',
        tecnologias: ['React', 'TypeScript', 'AutoHotkey v2'],
        repositorio: 'https://github.com/jorgelsgomes/AutoHotkey-Touch-Keyboard-Script-Generator-v2.0-',
    },
];

const estilosProjetos = `
    .portfolio-destaques { display: block; box-sizing: border-box; width: min(100%, 1170px); margin: 0 auto 48px; padding: 0 24px; text-align: left; }
    .portfolio-destaques h2 { font-size: clamp(1.6rem, 4vw, 2.2rem); margin: 0 0 18px; }
    .portfolio-projetos-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
    .portfolio-projeto { --acento: #8be4b6; min-width: 0; min-height: 225px; display: flex; flex-direction: column; background: #131618; border: 1px solid #32383b; border-radius: 14px; padding: 20px; }
    .portfolio-projeto[data-projeto="radar"] { --acento: #9cc8ff; }
    .portfolio-projeto[data-projeto="teclado"] { --acento: #f3c480; }
    .portfolio-projeto * { background-color: transparent; }
    .portfolio-projeto .portfolio-categoria { color: var(--acento); font-size: .8rem; text-transform: uppercase; letter-spacing: .08em; font-weight: 700; }
    .portfolio-projeto h3 { margin: 9px 0 8px; font-size: 1.35rem; }
    .portfolio-projeto p { color: #e0e5e6; width: auto; margin: 0 0 14px; padding: 0; text-align: left; font-size: .95rem; line-height: 1.5; }
    .portfolio-tecnologias { display: flex; flex-wrap: wrap; gap: 6px; list-style: none; margin: 0 0 18px; padding: 0; }
    .portfolio-tecnologias li { border: 1px solid #475158; border-radius: 20px; padding: 4px 8px; font-size: .77rem; color: #e1e7ea; }
    .portfolio-projeto-links { margin-top: auto; display: flex; flex-wrap: wrap; gap: 8px 16px; }
    .portfolio-projeto-links a { color: var(--acento); font-size: .92rem; padding: 4px 0; text-decoration: underline; text-underline-offset: 3px; }
    .portfolio-projeto-links a:focus-visible { outline: 2px solid var(--acento); outline-offset: 4px; }
    @media (max-width: 800px) { .portfolio-projetos-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
    @media (max-width: 560px) { .portfolio-destaques { padding: 0 16px; } .portfolio-projetos-grid { grid-template-columns: minmax(0, 1fr); } .portfolio-projeto { min-height: 0; } }
`;

function ProjetosEmDestaque() {
    return (
        <section id="projetos" className="portfolio-destaques" aria-labelledby="titulo-projetos">
            <style>{estilosProjetos}</style>
            <h2 id="titulo-projetos">Projetos em destaque</h2>
            <div className="portfolio-projetos-grid">
                {projetos.map(({ id, categoria, nome, descricao, tecnologias, repositorio, demonstracao }) => (
                    <article className="portfolio-projeto" data-projeto={id} key={id}>
                        <span className="portfolio-categoria">{categoria}</span>
                        <h3>{nome}</h3>
                        <p>{descricao}</p>
                        <ul className="portfolio-tecnologias" aria-label={`Tecnologias de ${nome}`}>
                            {tecnologias.map(tecnologia => <li key={tecnologia}>{tecnologia}</li>)}
                        </ul>
                        <div className="portfolio-projeto-links">
                            {demonstracao && <a href={demonstracao} aria-label={`Abrir ${nome}`}>Ver demonstração</a>}
                            <a href={repositorio} aria-label={`Ver código de ${nome} no GitHub`}>Ver código no GitHub</a>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}

function Home() {
    return (
        <>
            <Header />
            <div>
                <section className='sobre'>
                    <div className='img-sobre'>
                        <img src={fotoPerfil} alt="foto perfil" />
                    </div>
                    <div className='text-sobre'>
                        <p>
                            Atualmente estou reciclando meus conhecimentos em analise de sistemas e desenvolvimento web por meio da Trybe.
                            Tenho experiencia em designer gráfico desde jovem, criando artes, montagens e edições de vídeos.
                            Dessa forma esses trabalhos e o trato com ferramentas computacionais é algo natural para mim.
                        </p>
                    </div>
                </section>
                <ProjetosEmDestaque />
                <h1>Habilidades</h1>
                <section className='skills'>
                    <div className='imagem-container'>
                        <img className='imagem-container' width="48" height="48" src="https://img.icons8.com/color/48/html-5--v1.png" alt="html-5--v1" />
                        <div>
                            HTML5
                        </div>
                    </div>
                    <div className='imagem-container'>
                        <img className='imagem-container' width="48" height="48" src="https://img.icons8.com/color/48/css3.png" alt="css3" />
                        <div>
                            CSS3
                        </div>
                    </div>
                    <div className='imagem-container'>
                        <img className='imagem-container' width="48" height="48" src="https://img.icons8.com/color/48/javascript--v1.png" alt="javascript--v1" />
                        <div>
                            JavaScript
                        </div>
                    </div>
                    <div className='imagem-container'>
                        <img className='imagem-container' width="48" height="48" src="https://img.icons8.com/color/48/react-native.png" alt="react-native" />
                        <div>
                            React
                        </div>
                    </div>
                    <div className='imagem-container'>
                        <img className='imagem-container' width="48" height="48" src="https://img.icons8.com/color/48/redux.png" alt="redux" />
                        <div>
                            Redux
                        </div>
                    </div>
                    <div className='imagem-container'>
                        <img className='imagem-container' width="48" height="48" src="https://img.icons8.com/fluency/48/node-js.png" alt="node-js" />
                        <div>
                            Node.js
                        </div>
                    </div>
                    <div className='imagem-container'>
                        <img className='imagem-container' width="48" height="48" src="https://img.icons8.com/color/48/git.png" alt="git" />
                        <div>
                            Git
                        </div>
                    </div>
                </section>
            </div >
        </>
    );
}

export default Home;