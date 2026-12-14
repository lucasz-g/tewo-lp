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
          "Discovery workshops and process mapping to find where data and AI bring the most return.",
        capabilities: [
          "BPMN process mapping",
          "AI discovery workshops",
          "Requirements and solution design",
          "Data and AI roadmap",
        ],
      },
      {
        number: "02",
        layer: "Extensions & integrations",
        name: "ERP",
        description:
          "We extend your ERP with integrations, reports and automation — without replacing the system you already use.",
        capabilities: [
          "ERP integration via REST APIs",
          "SQL reports and queries (incl. Oracle)",
          "Extensions connected to the ERP",
          "Automated routines around the ERP",
        ],
      },
      {
        number: "03",
        layer: "Connectivity",
        name: "Integrations",
        description:
          "We connect ERP, Microsoft 365 and other platforms through APIs and data pipelines, so information flows without rework.",
        capabilities: [
          "REST APIs and Python services",
          "ETL pipelines",
          "Microsoft Fabric and Azure",
          "Microsoft Teams integration",
        ],
      },
      {
        number: "04",
        layer: "Efficiency",
        name: "Automation",
        description:
          "Event-driven flows that remove manual, repetitive tasks.",
        capabilities: [
          "Power Automate and Microsoft Forms",
          "Approval workflows",
          "SMS and WhatsApp alerts",
          "Automatic reports",
        ],
      },
      {
        number: "05",
        layer: "Visibility",
        name: "Data & BI",
        description:
          "Interactive dashboards, data analysis and machine learning models to support decisions.",
        capabilities: [
          "Interactive dashboards",
          "Exploratory data analysis",
          "Machine learning models",
          "Operational KPIs",
        ],
      },
      {
        number: "06",
        layer: "Intelligence",
        name: "Applied AI",
        description:
          "AI agents connected to your systems that search documents, query data and act on tickets — right inside Microsoft Teams.",
        capabilities: [
          "RAG assistants over internal documents",
          "Analytical agents and natural-language search",
          "MCP servers and tool calling",
          "Azure OpenAI agents in Microsoft Teams",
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
          "Workshops de descoberta e mapeamento de processos para encontrar onde dados e IA geram mais retorno.",
        capabilities: [
          "Mapeamento de processos (BPMN)",
          "Workshops de descoberta de IA",
          "Levantamento de requisitos e arquitetura",
          "Roadmap de dados e IA",
        ],
      },
      {
        number: "02",
        layer: "Extensões e integrações",
        name: "ERP",
        description:
          "Estendemos o ERP com integrações, relatórios e automações — sem trocar o sistema que você já usa.",
        capabilities: [
          "Integração do ERP via APIs REST",
          "Relatórios e consultas SQL (incl. Oracle)",
          "Extensões conectadas ao ERP",
          "Rotinas automatizadas em torno do ERP",
        ],
      },
      {
        number: "03",
        layer: "Conectividade",
        name: "Integrações",
        description:
          "Conectamos ERP, Microsoft 365 e outras plataformas com APIs e pipelines de dados, para a informação fluir sem retrabalho.",
        capabilities: [
          "APIs REST e serviços em Python",
          "Pipelines ETL",
          "Microsoft Fabric e Azure",
          "Integração com Microsoft Teams",
        ],
      },
      {
        number: "04",
        layer: "Eficiência",
        name: "Automações",
        description:
          "Fluxos orientados a eventos que eliminam tarefas manuais e repetitivas.",
        capabilities: [
          "Power Automate e Microsoft Forms",
          "Fluxos de aprovação",
          "Alertas por SMS e WhatsApp",
          "Relatórios automáticos",
        ],
      },
      {
        number: "05",
        layer: "Visibilidade",
        name: "Dados & BI",
        description:
          "Dashboards interativos, análise de dados e modelos de machine learning para apoiar decisões.",
        capabilities: [
          "Dashboards interativos",
          "Análise exploratória de dados",
          "Modelos de machine learning",
          "KPIs operacionais",
        ],
      },
      {
        number: "06",
        layer: "Inteligência",
        name: "IA aplicada",
        description:
          "Agentes de IA conectados aos seus sistemas, que buscam documentos, consultam dados e atuam em chamados — direto no Microsoft Teams.",
        capabilities: [
          "Assistentes com RAG sobre documentos internos",
          "Agentes analíticos e busca em linguagem natural",
          "Servidores MCP e tool calling",
          "Agentes Azure OpenAI no Microsoft Teams",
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
          "Talleres de descubrimiento y mapeo de procesos para encontrar dónde los datos y la IA generan más retorno.",
        capabilities: [
          "Mapeo de procesos (BPMN)",
          "Talleres de descubrimiento de IA",
          "Requisitos y arquitectura",
          "Hoja de ruta de datos e IA",
        ],
      },
      {
        number: "02",
        layer: "Extensiones e integraciones",
        name: "ERP",
        description:
          "Ampliamos el ERP con integraciones, informes y automatizaciones, sin cambiar el sistema que ya utilizas.",
        capabilities: [
          "Integración del ERP vía APIs REST",
          "Informes y consultas SQL (incl. Oracle)",
          "Extensiones conectadas al ERP",
          "Rutinas automatizadas alrededor del ERP",
        ],
      },
      {
        number: "03",
        layer: "Conectividad",
        name: "Integraciones",
        description:
          "Conectamos ERP, Microsoft 365 y otras plataformas con APIs y pipelines de datos, para que la información fluya sin retrabajo.",
        capabilities: [
          "APIs REST y servicios en Python",
          "Pipelines ETL",
          "Microsoft Fabric y Azure",
          "Integración con Microsoft Teams",
        ],
      },
      {
        number: "04",
        layer: "Eficiencia",
        name: "Automatizaciones",
        description:
          "Flujos orientados a eventos que eliminan tareas manuales y repetitivas.",
        capabilities: [
          "Power Automate y Microsoft Forms",
          "Flujos de aprobación",
          "Alertas por SMS y WhatsApp",
          "Informes automáticos",
        ],
      },
      {
        number: "05",
        layer: "Visibilidad",
        name: "Datos & BI",
        description:
          "Dashboards interactivos, análisis de datos y modelos de machine learning para apoyar decisiones.",
        capabilities: [
          "Dashboards interactivos",
          "Análisis exploratorio de datos",
          "Modelos de machine learning",
          "KPIs operativos",
        ],
      },
      {
        number: "06",
        layer: "Inteligencia",
        name: "IA aplicada",
        description:
          "Agentes de IA conectados a tus sistemas que buscan documentos, consultan datos y gestionan tickets, directamente en Microsoft Teams.",
        capabilities: [
          "Asistentes con RAG sobre documentos internos",
          "Agentes analíticos y búsqueda en lenguaje natural",
          "Servidores MCP y tool calling",
          "Agentes Azure OpenAI en Microsoft Teams",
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
          "Ateliers de découverte et cartographie des processus pour identifier où les données et l’IA rapportent le plus.",
        capabilities: [
          "Cartographie des processus (BPMN)",
          "Ateliers de découverte IA",
          "Besoins et architecture",
          "Feuille de route données et IA",
        ],
      },
      {
        number: "02",
        layer: "Extensions et intégrations",
        name: "ERP",
        description:
          "Nous étendons l’ERP avec des intégrations, des rapports et des automatisations, sans remplacer le système que vous utilisez déjà.",
        capabilities: [
          "Intégration de l’ERP par API REST",
          "Rapports et requêtes SQL (dont Oracle)",
          "Extensions connectées à l’ERP",
          "Routines automatisées autour de l’ERP",
        ],
      },
      {
        number: "03",
        layer: "Connectivité",
        name: "Intégrations",
        description:
          "Nous connectons ERP, Microsoft 365 et autres plateformes via des API et des pipelines de données, pour que l’information circule sans ressaisie.",
        capabilities: [
          "API REST et services Python",
          "Pipelines ETL",
          "Microsoft Fabric et Azure",
          "Intégration Microsoft Teams",
        ],
      },
      {
        number: "04",
        layer: "Efficacité",
        name: "Automatisations",
        description:
          "Des flux pilotés par les événements qui suppriment les tâches manuelles et répétitives.",
        capabilities: [
          "Power Automate et Microsoft Forms",
          "Circuits de validation",
          "Alertes SMS et WhatsApp",
          "Rapports automatiques",
        ],
      },
      {
        number: "05",
        layer: "Visibilité",
        name: "Données & BI",
        description:
          "Tableaux de bord interactifs, analyse de données et modèles de machine learning pour éclairer les décisions.",
        capabilities: [
          "Tableaux de bord interactifs",
          "Analyse exploratoire des données",
          "Modèles de machine learning",
          "KPI opérationnels",
        ],
      },
      {
        number: "06",
        layer: "Intelligence",
        name: "IA appliquée",
        description:
          "Des agents IA connectés à vos systèmes qui recherchent des documents, interrogent les données et traitent les tickets, directement dans Microsoft Teams.",
        capabilities: [
          "Assistants RAG sur vos documents internes",
          "Agents analytiques et recherche en langage naturel",
          "Serveurs MCP et tool calling",
          "Agents Azure OpenAI dans Microsoft Teams",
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
