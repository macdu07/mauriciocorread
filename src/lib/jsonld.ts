/*
 * Datos estructurados (schema.org) generados desde las colecciones.
 * Nada se escribe a mano: si un dato no existe en el contenido (fechas, email), no se emite.
 */

import { locales, projectsHref, type getPage, type getProjects, type getSettings, type Locale } from '../i18n';
import type { ShareImage } from './share-image';

type Settings = Awaited<ReturnType<typeof getSettings>>;
type Project = Awaited<ReturnType<typeof getProjects>>[number];
type Page = Awaited<ReturnType<typeof getPage>>;

const homeHref = (locale: Locale) => (locale === 'en' ? '/en/' : '/');
const abs = (path: string, site: URL) => new URL(path, site).href;
const personId = (site: URL) => abs('/#person', site);
const websiteId = (site: URL) => abs('/#website', site);
const graph = (...nodes: Record<string, unknown>[]) => ({ '@context': 'https://schema.org', '@graph': nodes });

/** Referencia breve a la persona: la ficha completa va en Inicio y en Sobre mí. */
const personRef = (settings: Settings, site: URL) => ({
  '@type': 'Person',
  '@id': personId(site),
  name: settings.siteName,
  url: site.href,
});

function person(settings: Settings, site: URL, portrait: string) {
  return {
    ...personRef(settings, site),
    image: abs(portrait, site),
    jobTitle: settings.role,
    workLocation: { '@type': 'Place', name: settings.location },
    ...(settings.contact.email && { email: `mailto:${settings.contact.email}` }),
    sameAs: settings.social.map((s) => s.href),
  };
}

/** Migas: Inicio › sección › página. Las etiquetas salen de la navegación. */
function breadcrumb(settings: Settings, locale: Locale, site: URL, sectionHref: string, last?: { name: string; url: string }) {
  const section = [...settings.nav, settings.navCta].find((l) => l.href === sectionHref);
  if (!section) return [];
  const trail = [
    { name: settings.siteName, url: abs(homeHref(locale), site) },
    { name: section.label, url: abs(sectionHref, site) },
    ...(last ? [last] : []),
  ];
  return [
    {
      '@type': 'BreadcrumbList',
      itemListElement: trail.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.name, item: t.url })),
    },
  ];
}

export function homeJsonLd(settings: Settings, title: string, locale: Locale, site: URL, portrait: string) {
  const url = abs(homeHref(locale), site);
  return graph(
    {
      // Un solo sitio para los dos idiomas: Google no admite nombres de sitio por subcarpeta.
      '@type': 'WebSite',
      '@id': websiteId(site),
      url: site.href,
      name: settings.siteName,
      alternateName: site.hostname,
      inLanguage: [...locales],
      publisher: { '@id': personId(site) },
    },
    {
      '@type': 'WebPage',
      '@id': `${url}#page`,
      url,
      name: title,
      inLanguage: locale,
      isPartOf: { '@id': websiteId(site) },
      about: { '@id': personId(site) },
      primaryImageOfPage: abs(portrait, site),
    },
    person(settings, site, portrait),
  );
}

export function aboutJsonLd(page: Page, settings: Settings, locale: Locale, site: URL, url: URL, portrait: string) {
  const about = page.aboutPage!;
  return graph(
    {
      '@type': 'ProfilePage',
      '@id': `${url.href}#page`,
      url: url.href,
      name: page.meta.title,
      inLanguage: locale,
      primaryImageOfPage: abs(portrait, site),
      mainEntity: {
        ...person(settings, site, portrait),
        description: about.lead,
        knowsAbout: about.skills.flatMap((group) => group.items),
      },
    },
    ...breadcrumb(settings, locale, site, url.pathname),
  );
}

/** Proyectos, Servicios y Contacto: solo las migas. */
export const sectionJsonLd = (settings: Settings, locale: Locale, site: URL, url: URL) =>
  graph(...breadcrumb(settings, locale, site, url.pathname));

export function caseJsonLd(project: Project, settings: Settings, locale: Locale, site: URL, url: URL, image: ShareImage) {
  return graph(
    {
      '@type': 'CreativeWork',
      '@id': `${url.href}#work`,
      name: project.title,
      description: project.summary,
      url: url.href,
      image: abs(image.src, site),
      inLanguage: locale,
      keywords: project.categories.join(', '),
      creator: personRef(settings, site),
      about: { '@type': 'WebSite', name: project.title, url: project.url, creator: { '@id': personId(site) } },
    },
    ...breadcrumb(settings, locale, site, projectsHref(locale), { name: project.title, url: url.href }),
  );
}
