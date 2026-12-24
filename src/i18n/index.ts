import { getCollection, getEntry } from 'astro:content';

export const locales = ['es', 'en'] as const;
export type Locale = (typeof locales)[number];

/** Etiquetas menores de interfaz que no pertenecen a ninguna colección. */
export const ui = {
  es: { newTab: 'abre en otra pestaña', pauseMotion: 'Pausar la animación del fondo' },
  en: { newTab: 'opens in a new tab', pauseMotion: 'Pause the background animation' },
} satisfies Record<Locale, Record<string, string>>;

export function toLocale(value: string | undefined): Locale {
  return value === 'en' ? 'en' : 'es';
}

export async function getSettings(locale: Locale) {
  const entry = await getEntry('settings', locale);
  if (!entry) throw new Error(`Faltan los ajustes para "${locale}"`);
  return entry.data;
}

export async function getPage(locale: Locale, slug: string) {
  const entry = await getEntry('pages', `${locale}/${slug}`);
  if (!entry) throw new Error(`Falta la página "${slug}" en "${locale}"`);
  return entry.data;
}

export type Settings = Awaited<ReturnType<typeof getSettings>>;
export type Project = Awaited<ReturnType<typeof getProjects>>[number];
export type Service = Awaited<ReturnType<typeof getServices>>[number];

export function whatsappHref({ contact }: Settings) {
  return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(contact.whatsappMessage)}`;
}

export async function getProjects(locale: Locale) {
  const all = await getCollection('projects', (p) => p.id.startsWith(`${locale}/`));
  return all.map((p) => ({ ...p.data, slug: p.id.split('/')[1] })).sort((a, b) => a.order - b.order);
}

export async function getServices(locale: Locale) {
  const all = await getCollection('services', (s) => s.id.startsWith(`${locale}/`));
  return all.map((s) => ({ ...s.data, slug: s.id.split('/')[1] })).sort((a, b) => a.order - b.order);
}

export function projectHref(locale: Locale, slug: string) {
  return locale === 'en' ? `/en/projects/${slug}/` : `/proyectos/${slug}/`;
}

export function servicesHref(locale: Locale) {
  return locale === 'en' ? '/en/services/' : '/servicios/';
}

export function projectsHref(locale: Locale) {
  return locale === 'en' ? '/en/projects/' : '/proyectos/';
}

export function fill(template: string, values: Record<string, string>) {
  return template.replace(/\{(\w+)\}/g, (_, k) => values[k] ?? '');
}
