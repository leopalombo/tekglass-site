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
import { trackWhatsAppConversion } from './tracking'

const LINKS = {
  whatsapp: 'https://wa.link/71b2x7',
  whatsappSinistro:
    'https://wa.link/71b2x7?text=Ol%C3%A1%2C%20vim%20pela%20campanha%20de%20sinistro%20e%20preciso%20de%20ajuda%20com%20meu%20blindado.',
  instagram: 'https://www.instagram.com/tekglass_oficial',
  evolution: 'https://www.instagram.com/stories/highlights/18040515856685348/',
}

const services = [
  'Manutenção de vidros blindados',
  'Sistema de Proteção Evolution',
  'Diagnóstico de delaminação e trincas',
  'Ajustes, vedação e acabamento técnico',
]

const process = [
  'Você envia fotos e dados do veículo',
  'A equipe avalia o melhor caminho técnico',
  'Recebe orientação clara antes de autorizar',
  'Execução com acabamento e foco em segurança',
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
        <a href="/#servicos">Serviços</a>
        <a href="/sinistro">Sinistro</a>
        <a href={LINKS.instagram} target="_blank" rel="noreferrer">
          Instagram
        </a>
      </nav>
      <a
        className="header-cta"
        href={LINKS.whatsapp}
        target="_blank"
        rel="noreferrer"
        onClick={() => trackWhatsAppConversion('header')}
      >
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
          <h1>Manutenção de blindados com resposta rápida e padrão técnico.</h1>
          <p>
            Atendimento para vidros blindados, ajustes, proteção e diagnóstico com uma
            equipe focada em preservar segurança, acabamento e valor do veículo.
          </p>
          <div className="hero-actions">
            <a
              className="primary-button"
              href={LINKS.whatsapp}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackWhatsAppConversion('home_hero')}
            >
              Falar com especialista
              <ArrowRight size={18} />
            </a>
            <a className="secondary-button" href={LINKS.evolution} target="_blank" rel="noreferrer">
              Ver Evolution
              <Camera size={18} />
            </a>
          </div>
          <div className="trust-row" aria-label="Diferenciais">
            <span>Diagnóstico técnico</span>
            <span>Atendimento direto</span>
            <span>Foco em blindados</span>
          </div>
        </div>
        <div className="vehicle-panel" aria-label="Vidro blindado em manutenção">
          <div className="glass-card">
            <img src={logo} alt="" />
            <div>
              <strong>Sistema Evolution</strong>
              <span>Proteção e manutenção para blindados</span>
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
              <strong>Checklist técnico</strong>
              <span>Análise antes da execução</span>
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
          Ruído, infiltração, vidro pesado, delaminação, trinca ou falha de vedação
          precisam de avaliação especializada. A TekGlass encurta o caminho entre o
          problema e a decisão correta.
        </p>
      </section>

      <section className="content-section" id="servicos">
        <div className="section-heading">
          <span className="section-kicker">Serviços</span>
          <h2>O que a TekGlass resolve</h2>
        </div>
        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service}>
              <CheckCircle2 size={22} />
              <h3>{service}</h3>
              <p>Avaliação objetiva, orientação transparente e execução alinhada ao perfil do veículo.</p>
            </article>
          ))}
        </div>
      </section>

      <section className="split-section">
        <div>
          <span className="section-kicker">Método</span>
          <h2>Atendimento direto para você não perder tempo.</h2>
          <p>
            O fluxo foi pensado para quem precisa decidir rápido sem abrir mão de
            critério técnico.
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
    'Modelo, ano e versão do veículo',
    'Nome da seguradora e número do sinistro',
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
          <h1>Teve sinistro em veículo blindado? Fale com a TekGlass agora.</h1>
          <p>
            Página direta para quem veio do Google e precisa orientar o processo com
            seguradora, avaliar dano em vidro blindado e acelerar o próximo passo.
          </p>
          <div className="hero-actions">
            <a
              className="primary-button"
              href={LINKS.whatsappSinistro}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackWhatsAppConversion('sinistro_hero')}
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
          <p>Quanto melhor a informação inicial, mais rápido o diagnóstico.</p>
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
          <h2>Uma rota simples entre o sinistro e a solução.</h2>
        </div>
        <div className="flow-grid">
          <article>
            <Car size={24} />
            <h3>1. Identificação do dano</h3>
            <p>Recebemos fotos, dados do veículo e contexto do ocorrido.</p>
          </article>
          <article>
            <ShieldCheck size={24} />
            <h3>2. Orientação para seguradora</h3>
            <p>Indicamos as informações que ajudam na análise do sinistro.</p>
          </article>
          <article>
            <Wrench size={24} />
            <h3>3. Execução técnica</h3>
            <p>Depois da autorização, seguimos com reparo, troca ou ajuste indicado.</p>
          </article>
        </div>
      </section>

      <section className="claim-cta">
        <Sparkles size={24} />
        <h2>Atendimento para sinistro precisa ser objetivo.</h2>
        <p>
          Clique no WhatsApp, envie as fotos e receba o direcionamento inicial da equipe.
        </p>
        <a
          className="primary-button"
          href={LINKS.whatsappSinistro}
          target="_blank"
          rel="noreferrer"
          onClick={() => trackWhatsAppConversion('sinistro_final_cta')}
        >
          Começar pelo WhatsApp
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
        <h2>Acompanhe serviços, resultados e o Evolution.</h2>
        <p>
          O embed fica pronto para exibir o perfil oficial. Caso o Instagram bloqueie a
          visualização no navegador, o botão abre o perfil direto.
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
      <p>Envie uma mensagem com fotos do veículo e receba orientação inicial.</p>
      <a
        className="primary-button"
        href={LINKS.whatsapp}
        target="_blank"
        rel="noreferrer"
        onClick={() => trackWhatsAppConversion('home_final_cta')}
      >
        Chamar no WhatsApp
        <MessageCircle size={18} />
      </a>
    </section>
  )
}

function FloatingWhatsApp({ href }: { href: string }) {
  return (
    <a
      className="floating-whatsapp"
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="WhatsApp"
      onClick={() => trackWhatsAppConversion('floating_whatsapp')}
    >
      <MessageCircle size={26} />
    </a>
  )
}

export default App
