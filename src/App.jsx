import './App.css';

// IMPORTANTE: Quando você tiver as fotos na pasta src/assets, 
// basta descomentar as linhas abaixo (remover o //)
 import fotoPerfil from './assets/minhafoto.png';
import imgFinancas from './assets/controlefinanceiro.png';
import imgavanger from './assets/avangershub.png';
import imglogilocal from './assets/logilocal.png';

function App() {
  // Links temporários para o site não ficar em branco enquanto você não coloca as fotos
  const placeholderPerfil = "https://via.placeholder.com/150";
  const placeholderProjeto = "https://via.placeholder.com/400x220/111122/00e6ff?text=Preview+Projeto";
  

  return (
    <div className="App">
      
      {/* --- SEÇÃO PRINCIPAL (HERO) --- */}
      <header className="hero-container">
        
        {/* Foto de Perfil - Se usar a sua, troque o src para {fotoPerfil} */}
        <img src={fotoPerfil} alt="Rodrigo Vitor" className="profile-photo" />

        <h2 className="subtitle">Rodrigo Vitor</h2>
        <h1 className="title">Desenvolvedor<br />Front-end</h1>

        {/* Barra de Contatos Rápida */}
        <div className="contact-bar">
          <a href="https://github.com/Rodrigo16000" target="_blank" rel="noreferrer" className="contact-icon" title="GitHub">
            <i className="fab fa-github"></i>
          </a>
          <a href="zarkrodrigo1600@gmail.com" className="contact-icon" title="E-mail">
            <i className="fas fa-envelope"></i>
          </a>
          <a href="https://wa.me/5527995182998" target="_blank" rel="noreferrer" className="contact-icon" title="WhatsApp">
            <i className="fab fa-whatsapp"></i>
          </a>
        </div>

        <p className="description">
          Em transição de carreira, unindo base técnica sólida com o desenvolvimento 
          de interfaces modernas e responsivas com <strong>React</strong>. 
          Buscando minha primeira oportunidade no setor de tecnologia.
        </p>
        
        <a href="https://linkedin.com/in/" target="_blank" rel="noreferrer" className="btn-linkedin">
          <i className="fab fa-linkedin"></i> Conectar no LinkedIn
        </a>
      </header>

      {/* --- SEÇÃO DE PROJETOS --- */}
<section className="projects-section">
  <h2 className="section-title"><span>Meus Projetos</span></h2>
  
  <div className="projects-grid">
    
    {/* Projeto 1 - Controle Financeiro */}
    <a href="https://rodrigo16000.github.io/Controle-Financeiro/" target="_blank" rel="noreferrer" className="project-link">
      <div className="project-card">
        <div className="project-image-container">
          <img src={imgFinancas} alt="Controle Financeiro" className="project-image" />
        </div>
        <div className="project-content">
          <h3>Controle Financeiro</h3>
          <p>Aplicação para gestão de finanças pessoais, com cálculo automático de saldo e histórico de transações.</p>
          <div className="tech-stack">
            <span className="tech-tag">JavaScript</span>
            <span className="tech-tag">HTML</span>
            <span className="tech-tag">Css</span>
          </div>
        </div>
      </div>
    </a>

    {/* Projeto 2 - Hub Cinema */}
    <a href="https://rodrigo16000.github.io/AvangersHub/" target="_blank" rel="noreferrer" className="project-link">
      <div className="project-card">
        <div className="project-image-container">
          <img src={imgavanger} alt="Avangers Hub" className="project-image" />
        </div>
        <div className="project-content">
          <h3>AvangersHub</h3>
          <p>Hub de filmes responsivo com Scroll Infinito, Filtros e Consumo de API (TMDB). Desenvolvido com Vanilla JS</p>
          <div className="tech-stack">
            <span className="tech-tag">HTML5</span>
            <span className="tech-tag">CSS Grid</span>
            <span className="tech-tag">Javascript</span>
          </div>
        </div>
      </div>
    </a>

    {/* Projeto 3 - Logilocal */}
    <a href="https://rodrigo16000.github.io/Painel-Loja/" target="_blank" rel="noreferrer" className="project-link">
      <div className="project-card">
        <div className="project-image-container">
          <img src={imglogilocal} alt="Clones de UI" className="project-image" />
        </div>
        <div className="project-content">
          <h3>Logilocal</h3>
          <p>LogiLocal é um dashboard de logística para gestão de entregas em tempo real.</p>
          <div className="tech-stack">
            <span className="tech-tag">Html</span>
            <span className="tech-tag">css</span>
            <span className="tech-tag">javascript</span>
          </div>
        </div>
      </div>
    </a>

  </div>
</section>

      {/* --- FOOTER --- */}
      <footer className="main-footer">
        Desenvolvido por Rodrigo Vitor • 2026
      </footer>
    </div>
  );
}

export default App;