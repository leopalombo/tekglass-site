import {
  ArrowRight,
  BadgeCheck,
  Car,
  Camera,
  CheckCircle2,
  ChevronRight,
  Clock3,
  FileCheck2,
  Gauge,
  MessageCircle,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  Wrench,
} from 'lucide-react'
import logo from './assets/tekglass-logo.png'
import './App.css'

const LINKS = {
  whatsapp: 'https://wa.link/71b2x7',
  whatsappSinistro:
    'https://wa.link/71b2x7?text=Ol%C3%A1%2C%20vim%20pela%20campanha%20de%20sinistro%20e%20preciso%20de%20ajuda%20com%20meu%20blindado.',
  instagram: 'https://www.instagram.com/tekglass_oficial',
  evolution: 'https://www.instagram.com/stories/highlights/18040515856685348/',
}

const services = [
  'Manutencao de vidros blindados',
  'Sistema de Protecao Evolution',
  'Diagnostico de delaminacao e trincas',
  'Ajustes, vedacao e acabamento tecnico',
]

const process = [
  'Voce envia fotos e dados do veiculo',
  'A equipe avalia o melhor caminho tecnico',
  'Recebe orientacao clara antes de autorizar',
  'Execucao com acabamento e foco em seguranca',
]

function App() {
  const isClaimPage = window.location.pathname.includes('sinistro')

  return isClaimPage ? <ClaimPage /> : <HomePage />
}

function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="/" aria-label="TekGlass">
        <img src={logo} alt="TekGlass" />
        <span>TekGlass</span>
      </a>
      <nav>
        <a href="/#servicos">Servicos</a>
        <a href="/sinistro">Sinistro</a>
        <a href={LINKS.instagram} target="_blank" rel="noreferrer">
          Instagram
        </a>
      </nav>
      <a className="header-cta" href={LINKS.whatsapp} target="_blank" rel="noreferrer">
        <PhoneCall size={18} />
        Contato
      </a>
    </header>
  )
}

function HomePage() {
  return (
    <main>
      <Header />
      <section className="hero-section">
        <div className="hero-copy">
          <div className="eyebrow">
            <ShieldCheck size={18} />
            Especialistas em blindados
          </div>
          <h1>Manutencao de blindados com resposta rapida e padrao tecnico.</h1>
          <p>
            Atendimento para vidros blindados, ajustes, protecao e diagnostico com uma
            equipe focada em preservar seguranca, acabamento e valor do veiculo.
          </p>
          <div className="hero-actions">
            <a className="primary-button" href={LINKS.whatsapp} target="_blank" rel="noreferrer">
              Falar com especialista
              <ArrowRight size={18} />
            </a>
            <a className="secondary-button" href={LINKS.evolution} target="_blank" rel="noreferrer">
              Ver Evolution
              <Camera size={18} />
            </a>
          </div>
          <div className="trust-row" aria-label="Diferenciais">
            <span>Diagnostico tecnico</span>
            <span>Atendimento direto</span>
            <span>Foco em blindados</span>
          </div>
        </div>
        <div className="vehicle-panel" aria-label="Vidro blindado em manutencao">
          <div className="glass-card">
            <img src={logo} alt="" />
            <div>
              <strong>Sistema Evolution</strong>
              <span>Protecao e manutencao para blindados</span>
            </div>
          </div>
          <div className="windshield">
            <span />
            <span />
            <span />
          </div>
          <div className="metric-card">
            <Gauge size={20} />
            <div>
              <strong>Checklist tecnico</strong>
              <span>Analise antes da execucao</span>
            </div>
          </div>
        </div>
      </section>

      <section className="problem-band">
        <div>
          <span className="section-kicker">Quando procurar</span>
          <h2>Pequenos sinais no blindado podem virar custo alto.</h2>
        </div>
        <p>
          Ruido, infiltracao, vidro pesado, delaminacao, trinca ou falha de vedacao
          precisam de avaliacao especializada. A TekGlass encurta o caminho entre o
          problema e a decisao correta.
        </p>
      </section>

      <section className="content-section" id="servicos">
        <div className="section-heading">
          <span className="section-kicker">Servicos</span>
          <h2>O que a TekGlass resolve</h2>
        </div>
        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service}>
              <CheckCircle2 size={22} />
              <h3>{service}</h3>
              <p>Avaliacao objetiva, orientacao transparente e execucao alinhada ao perfil do veiculo.</p>
            </article>
          ))}
        </div>
      </section>

      <section className="split-section">
        <div>
          <span className="section-kicker">Metodo</span>
          <h2>Atendimento direto para voce nao perder tempo.</h2>
          <p>
            O fluxo foi pensado para quem precisa decidir rapido sem abrir mao de
            criterio tecnico.
          </p>
        </div>
        <ol className="steps">
          {process.map((step) => (
            <li key={step}>
              <ChevronRight size={18} />
              {step}
            </li>
          ))}
        </ol>
      </section>

      <InstagramSection />
      <FinalCta />
      <FloatingWhatsApp href={LINKS.whatsapp} />
    </main>
  )
}

function ClaimPage() {
  const checklist = [
    'Fotos do dano no vidro ou blindagem',
    'Modelo, ano e versao do veiculo',
    'Nome da seguradora e numero do sinistro',
    'Prazo desejado para vistoria ou reparo',
  ]

  return (
    <main>
      <Header />
      <section className="claim-hero">
        <div className="claim-copy">
          <div className="eyebrow urgent">
            <FileCheck2 size={18} />
            Sinistro de seguradora
          </div>
          <h1>Teve sinistro em veiculo blindado? Fale com a TekGlass agora.</h1>
          <p>
            Pagina direta para quem veio do Google e precisa orientar o processo com
            seguradora, avaliar dano em vidro blindado e acelerar o proximo passo.
          </p>
          <div className="hero-actions">
            <a
              className="primary-button"
              href={LINKS.whatsappSinistro}
              target="_blank"
              rel="noreferrer"
            >
              Abrir atendimento de sinistro
              <MessageCircle size={18} />
            </a>
            <a className="secondary-button" href="tel:+5500000000000">
              Ligar agora
              <PhoneCall size={18} />
            </a>
          </div>
        </div>
        <aside className="claim-card">
          <Clock3 size={24} />
          <h2>Envie o caso em minutos</h2>
          <p>Quanto melhor a informacao inicial, mais rapido o diagnostico.</p>
          <ul>
            {checklist.map((item) => (
              <li key={item}>
                <BadgeCheck size={18} />
                {item}
              </li>
            ))}
          </ul>
        </aside>
      </section>

      <section className="claim-flow">
        <div className="section-heading">
          <span className="section-kicker">Para campanha</span>
          <h2>Uma rota simples entre o sinistro e a solucao.</h2>
        </div>
        <div className="flow-grid">
          <article>
            <Car size={24} />
            <h3>1. Identificacao do dano</h3>
            <p>Recebemos fotos, dados do veiculo e contexto do ocorrido.</p>
          </article>
          <article>
            <ShieldCheck size={24} />
            <h3>2. Orientacao para seguradora</h3>
            <p>Indicamos as informacoes que ajudam na analise do sinistro.</p>
          </article>
          <article>
            <Wrench size={24} />
            <h3>3. Execucao tecnica</h3>
            <p>Depois da autorizacao, seguimos com reparo, troca ou ajuste indicado.</p>
          </article>
        </div>
      </section>

      <section className="claim-cta">
        <Sparkles size={24} />
        <h2>Atendimento para sinistro precisa ser objetivo.</h2>
        <p>
          Clique no WhatsApp, envie as fotos e receba o direcionamento inicial da equipe.
        </p>
        <a className="primary-button" href={LINKS.whatsappSinistro} target="_blank" rel="noreferrer">
          Comecar pelo WhatsApp
          <ArrowRight size={18} />
        </a>
      </section>
      <FloatingWhatsApp href={LINKS.whatsappSinistro} />
    </main>
  )
}

function InstagramSection() {
  return (
    <section className="instagram-section" id="instagram">
      <div>
        <span className="section-kicker">Instagram</span>
        <h2>Acompanhe servicos, resultados e o Evolution.</h2>
        <p>
          O embed fica pronto para exibir o perfil oficial. Caso o Instagram bloqueie a
          visualizacao no navegador, o botao abre o perfil direto.
        </p>
        <a className="secondary-button" href={LINKS.instagram} target="_blank" rel="noreferrer">
          Abrir perfil
          <Camera size={18} />
        </a>
      </div>
      <div className="instagram-embed">
        <iframe
          src="https://www.instagram.com/tekglass_oficial/embed"
          title="Instagram TekGlass"
          loading="lazy"
        />
      </div>
    </section>
  )
}

function FinalCta() {
  return (
    <section className="final-cta">
      <h2>Precisa avaliar um blindado agora?</h2>
      <p>Envie uma mensagem com fotos do veiculo e receba orientacao inicial.</p>
      <a className="primary-button" href={LINKS.whatsapp} target="_blank" rel="noreferrer">
        Chamar no WhatsApp
        <MessageCircle size={18} />
      </a>
    </section>
  )
}

function FloatingWhatsApp({ href }: { href: string }) {
  return (
    <a className="floating-whatsapp" href={href} target="_blank" rel="noreferrer" aria-label="WhatsApp">
      <MessageCircle size={26} />
    </a>
  )
}

export default App
