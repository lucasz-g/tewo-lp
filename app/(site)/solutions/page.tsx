import type { Metadata } from "next";
import Link from "next/link";
import ArrowIcon from "../../components/ArrowIcon";
import FoldText from "../../components/FoldText";
import { getLocale } from "../../i18n";

const copy = {
  en: {
    metadata: {
      title: "Services | TEWO",
      description:
        "Technology consulting, ERP extension and customization, integrations, automation, dashboards and applied AI for small and mid-sized companies.",
    },
    kicker: "TEWO Services",
    title: "Solutions",
    lead: "ERP extensions, integrations, data and applied AI — tailored to the way your company works.",
    explore: "See our services",
    servicesLabel: "What we do",
    servicesTitle: "Consulting + corporate solutions.",
    servicesSubtitle:
      "From diagnosis to rollout, focused on results for small and mid-sized companies.",
    processLabel: "How we work",
    processTitle: "Short cycles, visible results.",
    ready: "Shall we talk?",
    cta: "Tell us which process is slowing your operation down. We’ll show you how to solve it.",
    contact: "Talk to TEWO",
    services: [
      {
        number: "01",
        layer: "Diagnosis",
        name: "Consulting",
        description:
          "We map your processes, systems and data to prioritize what brings the most return.",
        capabilities: [
          "Process mapping",
          "Systems and data assessment",
          "Data and AI roadmap",
          "Project follow-up",
        ],
      },
      {
        number: "02",
        layer: "Extension & customization",
        name: "ERP",
        description:
          "We adapt your ERP to your operation — without replacing the system you already use.",
        capabilities: [
          "Custom screens and workflows",
          "Tailored reports and fields",
          "Business rules",
          "Extensions and add-ons",
        ],
      },
      {
        number: "03",
        layer: "Connectivity",
        name: "Integrations",
        description:
          "We connect ERP, CRM, e-commerce, spreadsheets and other platforms so data flows without rework.",
        capabilities: [
          "API integrations",
          "Data synchronization",
          "ETL pipelines",
          "Integration monitoring",
        ],
      },
      {
        number: "04",
        layer: "Efficiency",
        name: "Automation",
        description:
          "We remove manual, repetitive tasks with automated flows your team can trust.",
        capabilities: [
          "Routine automation",
          "Approval workflows",
          "Automatic reports",
          "Alerts and notifications",
        ],
      },
      {
        number: "05",
        layer: "Visibility",
        name: "Data & BI",
        description:
          "Dashboards and indicators that show how the business is doing, in real time.",
        capabilities: [
          "Management dashboards",
          "KPIs and goals",
          "Data modeling",
          "Data science and forecasting",
        ],
      },
      {
        number: "06",
        layer: "Intelligence",
        name: "Applied AI",
        description:
          "AI agents that read your documents and data and answer in plain language.",
        capabilities: [
          "RAG agents over internal documents",
          "Analytical agents for data questions",
          "MCP servers connecting AI to your systems",
          "Internal assistants for teams",
        ],
      },
    ],
    steps: [
      ["Diagnosis", "We understand the process, the systems involved and the goal."],
      ["Proposal", "Clear scope, deadlines and expected results."],
      ["Rollout", "Incremental deliveries, validated with your team."],
      ["Evolution", "Monitoring, support and continuous improvement."],
    ],
  },
  pt: {
    metadata: {
      title: "Serviços | TEWO",
      description:
        "Consultoria em tecnologia, extensão e customização de ERP, integrações, automações, dashboards e IA aplicada para pequenas e médias empresas.",
    },
    kicker: "Serviços TEWO",
    title: "Soluções",
    lead: "Extensões de ERP, integrações, dados e IA aplicada — sob medida para a forma como a sua empresa trabalha.",
    explore: "Ver serviços",
    servicesLabel: "O que fazemos",
    servicesTitle: "Consultoria + soluções corporativas.",
    servicesSubtitle:
      "Do diagnóstico à implantação, com foco em resultado para pequenas e médias empresas.",
    processLabel: "Como trabalhamos",
    processTitle: "Ciclos curtos, resultados visíveis.",
    ready: "Vamos conversar?",
    cta: "Conte qual processo está travando a sua operação. A gente mostra como resolver.",
    contact: "Fale com a TEWO",
    services: [
      {
        number: "01",
        layer: "Diagnóstico",
        name: "Consultoria",
        description:
          "Mapeamos processos, sistemas e dados para priorizar o que gera mais retorno.",
        capabilities: [
          "Mapeamento de processos",
          "Avaliação de sistemas e dados",
          "Roadmap de dados e IA",
          "Acompanhamento de projetos",
        ],
      },
      {
        number: "02",
        layer: "Extensão e customização",
        name: "ERP",
        description:
          "Adaptamos o ERP à sua operação — sem trocar o sistema que você já usa.",
        capabilities: [
          "Customização de telas e fluxos",
          "Relatórios e campos específicos",
          "Regras de negócio",
          "Extensões e add-ons",
        ],
      },
      {
        number: "03",
        layer: "Conectividade",
        name: "Integrações",
        description:
          "Conectamos ERP, CRM, e-commerce, planilhas e outras plataformas para os dados fluírem sem retrabalho.",
        capabilities: [
          "Integrações via API",
          "Sincronização de dados",
          "Pipelines ETL",
          "Monitoramento de integrações",
        ],
      },
      {
        number: "04",
        layer: "Eficiência",
        name: "Automações",
        description:
          "Eliminamos tarefas manuais e repetitivas com fluxos automáticos e confiáveis.",
        capabilities: [
          "Automação de rotinas",
          "Fluxos de aprovação",
          "Relatórios automáticos",
          "Alertas e notificações",
        ],
      },
      {
        number: "05",
        layer: "Visibilidade",
        name: "Dados & BI",
        description:
          "Dashboards e indicadores que mostram como o negócio está, em tempo real.",
        capabilities: [
          "Dashboards gerenciais",
          "KPIs e metas",
          "Modelagem de dados",
          "Data science e previsões",
        ],
      },
      {
        number: "06",
        layer: "Inteligência",
        name: "IA aplicada",
        description:
          "Agentes de IA que consultam seus documentos e dados e respondem em linguagem natural.",
        capabilities: [
          "Agentes com RAG sobre documentos internos",
          "Agentes analíticos para perguntas sobre dados",
          "Servidores MCP conectando a IA aos seus sistemas",
          "Assistentes internos para equipes",
        ],
      },
    ],
    steps: [
      ["Diagnóstico", "Entendemos o processo, os sistemas envolvidos e o objetivo."],
      ["Proposta", "Escopo, prazos e resultados esperados, tudo claro."],
      ["Implantação", "Entregas incrementais, validadas com a sua equipe."],
      ["Evolução", "Acompanhamento, suporte e melhoria contínua."],
    ],
  },
  es: {
    metadata: {
      title: "Servicios | TEWO",
      description:
        "Consultoría tecnológica, extensión y personalización de ERP, integraciones, automatizaciones, dashboards e IA aplicada para pequeñas y medianas empresas.",
    },
    kicker: "Servicios TEWO",
    title: "Soluciones",
    lead: "Extensiones de ERP, integraciones, datos e IA aplicada — a la medida de cómo trabaja tu empresa.",
    explore: "Ver servicios",
    servicesLabel: "Qué hacemos",
    servicesTitle: "Consultoría + soluciones corporativas.",
    servicesSubtitle:
      "Del diagnóstico a la implantación, con foco en resultados para pequeñas y medianas empresas.",
    processLabel: "Cómo trabajamos",
    processTitle: "Ciclos cortos, resultados visibles.",
    ready: "¿Hablamos?",
    cta: "Cuéntanos qué proceso frena tu operación. Te mostramos cómo resolverlo.",
    contact: "Habla con TEWO",
    services: [
      {
        number: "01",
        layer: "Diagnóstico",
        name: "Consultoría",
        description:
          "Mapeamos procesos, sistemas y datos para priorizar lo que genera más retorno.",
        capabilities: [
          "Mapeo de procesos",
          "Evaluación de sistemas y datos",
          "Hoja de ruta de datos e IA",
          "Seguimiento de proyectos",
        ],
      },
      {
        number: "02",
        layer: "Extensión y personalización",
        name: "ERP",
        description:
          "Adaptamos el ERP a tu operación, sin cambiar el sistema que ya utilizas.",
        capabilities: [
          "Pantallas y flujos personalizados",
          "Informes y campos específicos",
          "Reglas de negocio",
          "Extensiones y add-ons",
        ],
      },
      {
        number: "03",
        layer: "Conectividad",
        name: "Integraciones",
        description:
          "Conectamos ERP, CRM, e-commerce, hojas de cálculo y otras plataformas para que los datos fluyan sin retrabajo.",
        capabilities: [
          "Integraciones vía API",
          "Sincronización de datos",
          "Pipelines ETL",
          "Monitorización de integraciones",
        ],
      },
      {
        number: "04",
        layer: "Eficiencia",
        name: "Automatizaciones",
        description:
          "Eliminamos tareas manuales y repetitivas con flujos automáticos y fiables.",
        capabilities: [
          "Automatización de rutinas",
          "Flujos de aprobación",
          "Informes automáticos",
          "Alertas y notificaciones",
        ],
      },
      {
        number: "05",
        layer: "Visibilidad",
        name: "Datos & BI",
        description:
          "Dashboards e indicadores que muestran cómo va el negocio, en tiempo real.",
        capabilities: [
          "Dashboards de gestión",
          "KPIs y objetivos",
          "Modelado de datos",
          "Data science y previsiones",
        ],
      },
      {
        number: "06",
        layer: "Inteligencia",
        name: "IA aplicada",
        description:
          "Agentes de IA que consultan tus documentos y datos y responden en lenguaje natural.",
        capabilities: [
          "Agentes con RAG sobre documentos internos",
          "Agentes analíticos para preguntas sobre datos",
          "Servidores MCP que conectan la IA a tus sistemas",
          "Asistentes internos para equipos",
        ],
      },
    ],
    steps: [
      ["Diagnóstico", "Entendemos el proceso, los sistemas implicados y el objetivo."],
      ["Propuesta", "Alcance, plazos y resultados esperados, todo claro."],
      ["Implantación", "Entregas incrementales, validadas con tu equipo."],
      ["Evolución", "Seguimiento, soporte y mejora continua."],
    ],
  },
  fr: {
    metadata: {
      title: "Services | TEWO",
      description:
        "Conseil technologique, extension et personnalisation d’ERP, intégrations, automatisations, tableaux de bord et IA appliquée pour les petites et moyennes entreprises.",
    },
    kicker: "Services TEWO",
    title: "Solutions",
    lead: "Extensions ERP, intégrations, données et IA appliquée — adaptées à la façon dont votre entreprise travaille.",
    explore: "Voir nos services",
    servicesLabel: "Ce que nous faisons",
    servicesTitle: "Conseil + solutions d’entreprise.",
    servicesSubtitle:
      "Du diagnostic au déploiement, avec un objectif de résultats pour les petites et moyennes entreprises.",
    processLabel: "Notre méthode",
    processTitle: "Des cycles courts, des résultats visibles.",
    ready: "On en parle ?",
    cta: "Dites-nous quel processus freine votre activité. Nous vous montrons comment le résoudre.",
    contact: "Parler à TEWO",
    services: [
      {
        number: "01",
        layer: "Diagnostic",
        name: "Conseil",
        description:
          "Nous cartographions processus, systèmes et données pour prioriser ce qui rapporte le plus.",
        capabilities: [
          "Cartographie des processus",
          "Évaluation des systèmes et des données",
          "Feuille de route données et IA",
          "Suivi de projets",
        ],
      },
      {
        number: "02",
        layer: "Extension et personnalisation",
        name: "ERP",
        description:
          "Nous adaptons l’ERP à votre activité, sans remplacer le système que vous utilisez déjà.",
        capabilities: [
          "Écrans et flux personnalisés",
          "Rapports et champs spécifiques",
          "Règles métier",
          "Extensions et add-ons",
        ],
      },
      {
        number: "03",
        layer: "Connectivité",
        name: "Intégrations",
        description:
          "Nous connectons ERP, CRM, e-commerce, tableurs et autres plateformes pour que les données circulent sans ressaisie.",
        capabilities: [
          "Intégrations par API",
          "Synchronisation des données",
          "Pipelines ETL",
          "Supervision des intégrations",
        ],
      },
      {
        number: "04",
        layer: "Efficacité",
        name: "Automatisations",
        description:
          "Nous supprimons les tâches manuelles et répétitives grâce à des flux automatiques fiables.",
        capabilities: [
          "Automatisation des routines",
          "Circuits de validation",
          "Rapports automatiques",
          "Alertes et notifications",
        ],
      },
      {
        number: "05",
        layer: "Visibilité",
        name: "Données & BI",
        description:
          "Des tableaux de bord et indicateurs qui montrent l’état de l’activité, en temps réel.",
        capabilities: [
          "Tableaux de bord de pilotage",
          "KPI et objectifs",
          "Modélisation des données",
          "Data science et prévisions",
        ],
      },
      {
        number: "06",
        layer: "Intelligence",
        name: "IA appliquée",
        description:
          "Des agents IA qui consultent vos documents et données et répondent en langage naturel.",
        capabilities: [
          "Agents RAG sur vos documents internes",
          "Agents analytiques pour interroger vos données",
          "Serveurs MCP reliant l’IA à vos systèmes",
          "Assistants internes pour les équipes",
        ],
      },
    ],
    steps: [
      ["Diagnostic", "Nous comprenons le processus, les systèmes concernés et l’objectif."],
      ["Proposition", "Périmètre, délais et résultats attendus, en toute clarté."],
      ["Déploiement", "Des livraisons progressives, validées avec votre équipe."],
      ["Évolution", "Suivi, support et amélioration continue."],
    ],
  },
} as const;

export async function generateMetadata(): Promise<Metadata> {
  return copy[await getLocale()].metadata;
}

export default async function Solutions() {
  const text = copy[await getLocale()];

  return (
    <main className="solutions-page">
      <div className="solutions-glow" aria-hidden="true" />
      <div className="solutions-grid" aria-hidden="true" />

      <section className="solutions-hero">
        <span className="solutions-kicker">{text.kicker}</span>
        <h1 className="solutions-title">{text.title}</h1>
        <p className="solutions-lead">
          <FoldText
            text={text.lead}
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
            className="solutions-fold-text"
          />
        </p>
        <a className="solutions-scroll" href="#services">
          {text.explore}
          <ArrowIcon direction="down" />
        </a>
      </section>

      <section id="services" className="solutions-portfolio">
        <div className="solutions-portfolio__heading">
          <span>{text.servicesLabel}</span>
          <h2>{text.servicesTitle}</h2>
          <p className="solutions-portfolio__subtitle">{text.servicesSubtitle}</p>
        </div>

        <div className="solutions-list">
          {text.services.map((service) => (
            <article className="solution-card" key={service.number}>
              <div className="solution-card__top">
                <span>{service.number}</span>
                <h3>{service.name}</h3>
              </div>

              <span className="solution-card__layer">{service.layer}</span>

              <p className="solution-card__description">{service.description}</p>

              <ul>
                {service.capabilities.map((capability) => (
                  <li key={capability}>{capability}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="solutions-process">
        <div className="solutions-portfolio__heading">
          <span>{text.processLabel}</span>
          <h2>{text.processTitle}</h2>
        </div>

        <ol className="solutions-steps">
          {text.steps.map(([title, description], index) => (
            <li key={title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{title}</strong>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="solutions-cta">
        <span>{text.ready}</span>
        <h2>{text.cta}</h2>
        <Link href="/contact">
          {text.contact} <ArrowIcon />
        </Link>
      </section>
    </main>
  );
}
