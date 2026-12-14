import Footer from "../components/Footer";
import UniversalNav from "../components/UniversalNav";
import { getLocale } from "../i18n";

export default async function SiteLayout({ children }: LayoutProps<"/">) {
  const locale = await getLocale();

  return (
    <>
      <UniversalNav locale={locale} />
      {children}
      <Footer locale={locale} />
    </>
  );
}
