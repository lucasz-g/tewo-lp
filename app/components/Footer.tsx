import Image from "next/image";
import Link from "next/link";
import type { Locale } from "../i18n";
import ArrowIcon from "./ArrowIcon";

const copy = {
  en: {
    statement: "Technology, data and AI consulting for companies that want to go further.",
    navigation: "Footer navigation",
    home: "Home",
    solutions: "Solutions",
    contact: "Contact",
    rights: "All rights reserved.",
    location: "São Paulo · Brazil",
  },
  pt: {
    statement: "Consultoria em tecnologia, dados e IA para empresas que querem ir além.",
    navigation: "Navegação do rodapé",
    home: "Início",
    solutions: "Soluções",
    contact: "Contato",
    rights: "Todos os direitos reservados.",
    location: "São Paulo · Brasil",
  },
  es: {
    statement: "Consultoría en tecnología, datos e IA para empresas que quieren ir más allá.",
    navigation: "Navegación del pie de página",
    home: "Inicio",
    solutions: "Soluciones",
    contact: "Contacto",
    rights: "Todos los derechos reservados.",
    location: "São Paulo · Brasil",
  },
  fr: {
    statement: "Conseil en technologie, données et IA pour les entreprises qui veulent aller plus loin.",
    navigation: "Navigation du pied de page",
    home: "Accueil",
    solutions: "Solutions",
    contact: "Contact",
    rights: "Tous droits réservés.",
    location: "São Paulo · Brésil",
  },
} as const;

export default function Footer({ locale }: { locale: Locale }) {
  const text = copy[locale];
  const links = [
    { label: text.home, href: "/" },
    { label: text.solutions, href: "/solutions" },
    { label: text.contact, href: "/contact" },
  ];

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__top">
          <Link href="/" className="site-footer__brand" aria-label={`TEWO — ${text.home}`}>
            <Image src="/logo-tewo-red.svg" alt="TEWO" width={1332} height={172} />
          </Link>

          <p>{text.statement}</p>

          <nav className="site-footer__links" aria-label={text.navigation}>
            {links.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
                {link.href === "/contact" ? <ArrowIcon /> : null}
              </Link>
            ))}
          </nav>
        </div>

        <div className="site-footer__bottom">
          <span>© {new Date().getFullYear()} TEWO Systems SL.</span>
          <span>{text.rights}</span>
          <span>{text.location}</span>
        </div>
      </div>
    </footer>
  );
}
