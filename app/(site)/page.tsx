import Image from "next/image";
import FoldText from "../components/FoldText";
import GradientWaves from "../components/GradientWaves";
import ArrowIcon from "../components/ArrowIcon";
import { getLocale } from "../i18n";

const copy = {
  en: {
    hero: "Technology, data and AI consulting. Your systems working for your business.", explore: "Our services", talk: "Talk to us",
    about: "About TEWO", title: "Get more out of the systems you already have.", accent: " With data and AI.",
    lead: "We are a consultancy that helps small and mid-sized companies get the most out of their ERP and the tools they already use.",
    body: "We build ERP extensions and integrations, connect platforms, automate processes and apply data and artificial intelligence to support everyday decisions.", principles: "How TEWO works",
    items: [["Consulting", "A clear diagnosis before any solution."], ["Integration", "ERP, spreadsheets and platforms speaking the same language."], ["Intelligence", "Dashboards and AI agents on top of your own data."]],
  },
  pt: {
    hero: "Consultoria em tecnologia, dados e IA. Seus sistemas trabalhando pelo seu negócio.", explore: "Nossos serviços", talk: "Fale conosco",
    about: "Sobre a TEWO", title: "Tire mais dos sistemas que você já tem.", accent: " Com dados e IA.",
    lead: "Somos uma consultoria que ajuda pequenas e médias empresas a aproveitar ao máximo o ERP e as ferramentas que já utilizam.",
    body: "Criamos extensões e integrações para sistemas ERP, conectamos plataformas, automatizamos processos e aplicamos dados e inteligência artificial para apoiar as decisões do dia a dia.", principles: "Como a TEWO trabalha",
    items: [["Consultoria", "Diagnóstico claro antes de qualquer solução."], ["Integração", "ERP, planilhas e plataformas falando a mesma língua."], ["Inteligência", "Dashboards e agentes de IA sobre os seus próprios dados."]],
  },
  es: {
    hero: "Consultoría en tecnología, datos e IA. Tus sistemas trabajando para tu negocio.", explore: "Nuestros servicios", talk: "Hablemos",
    about: "Sobre TEWO", title: "Saca más partido a los sistemas que ya tienes.", accent: " Con datos e IA.",
    lead: "Somos una consultora que ayuda a pequeñas y medianas empresas a aprovechar al máximo su ERP y las herramientas que ya utilizan.",
    body: "Creamos extensiones e integraciones para sistemas ERP, conectamos plataformas, automatizamos procesos y aplicamos datos e inteligencia artificial para apoyar las decisiones del día a día.", principles: "Cómo trabaja TEWO",
    items: [["Consultoría", "Un diagnóstico claro antes de cualquier solución."], ["Integración", "ERP, hojas de cálculo y plataformas hablando el mismo idioma."], ["Inteligencia", "Dashboards y agentes de IA sobre tus propios datos."]],
  },
  fr: {
    hero: "Conseil en technologie, données et IA. Vos systèmes au service de votre activité.", explore: "Nos services", talk: "Parlons-nous",
    about: "À propos de TEWO", title: "Tirez le meilleur des systèmes que vous avez déjà.", accent: " Avec les données et l’IA.",
    lead: "Nous sommes un cabinet de conseil qui aide les petites et moyennes entreprises à exploiter pleinement leur ERP et les outils qu’elles utilisent déjà.",
    body: "Nous créons des extensions et intégrations pour les systèmes ERP, connectons les plateformes, automatisons les processus et appliquons les données et l’intelligence artificielle aux décisions du quotidien.", principles: "Comment TEWO travaille",
    items: [["Conseil", "Un diagnostic clair avant toute solution."], ["Intégration", "ERP, tableurs et plateformes parlant la même langue."], ["Intelligence", "Tableaux de bord et agents IA sur vos propres données."]],
  },
} as const;

export default async function Home() {
  const text = copy[await getLocale()];

  return (
    <main className="home-shell">
      <div className="hero-waves" aria-hidden="true">
        <GradientWaves
          horizonColor="#ffffff"
          waveColor="#f4d6d9"
          crestColor="#da1f2e"
          speed={0.32}
          amplitude={2.4}
          waveScale={0.55}
          waveRatio={0.9}
          swell={34}
          turbulence={18}
          tilt={1.11}
          zoom={1}
          height={5.5}
          fogDepth={16}
          detail="medium"
          brightness={1.05}
          opacity={1}
          mouseInteraction
          parallaxStrength={0.35}
          grain
          grainIntensity={0.035}
        />
      </div>
      <div className="hero-scrim" aria-hidden="true" />

      <section id="home" className="hero-section">
        <div className="hero-content">

          <Image
            src="/logo-tewo-red.svg"
            alt="TEWO"
            width={1332}
            height={172}
            priority
            className="hero-logo"
          />

          <h1 className="home-fold-heading">
            <FoldText
              text={text.hero}
              splitBy="char"
              hinge="top"
              trigger="mount"
              duration={0.65}
              stagger={0.028}
              ease="power3.out"
              perspective={700}
              creaseShading={0.55}
              fontSize="clamp(1rem, 1.6vw, 1.2rem)"
              fontWeight={400}
              color="rgb(17 17 17 / 0.82)"
              className="home-fold-text"
            />
          </h1>

          <div className="hero-actions">
            <a className="button button--primary" href="/solutions">
              {text.explore}
              <ArrowIcon />
            </a>
            <a className="button button--secondary" href="/contact">
              {text.talk}
            </a>
          </div>
        </div>
      </section>

      <section id="about" className="about-section">
        <div className="about-section__inner">
          <div className="about-section__intro">
            <span className="section-label">{text.about}</span>
            <h2>
              {text.title}
              <span>{text.accent}</span>
            </h2>
          </div>

          <div className="about-section__content">
            <p className="about-section__lead">
              {text.lead}
            </p>
            <p>
              {text.body}
            </p>

            <div className="about-principles" aria-label={text.principles}>
              {text.items.map(([title, description], index) => (
                <div key={title}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <strong>{title}</strong>
                  <p>{description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
