import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/*
 * Todo el contenido editable vive aquí, por idioma (`es/…`, `en/…`).
 * Para migrar a Strapi: sustituir cada `loader` por uno que consulte la API
 * (manteniendo los mismos esquemas). Los componentes no cambian.
 */

const link = z.object({ label: z.string(), href: z.string() });

const settings = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/settings' }),
  schema: z.object({
    siteName: z.string(),
    role: z.string(),
    location: z.string(),
    skipLink: z.string(),
    nav: z.array(link),
    navCta: link,
    langSwitch: z.object({ label: z.string(), href: z.string(), lang: z.string(), name: z.string() }),
    a11y: z.object({ home: z.string(), navMain: z.string(), navMenu: z.string(), navFooter: z.string() }),
    contact: z.object({
      whatsapp: z.string(),
      whatsappDisplay: z.string(),
      whatsappMessage: z.string(),
      email: z.string().optional(),
    }),
    social: z.array(link),
    footer: z.object({
      copyright: z.string(),
      backToTop: z.string(),
    }),
  }),
});

const titledItem = z.object({ title: z.string(), body: z.string() });

const pages = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/pages' }),
  schema: ({ image }) => z.object({
    meta: z.object({ title: z.string(), description: z.string() }),
    // Inicio
    hero: z
      .object({ title: z.string(), lead: z.string(), primaryCta: link, whatsappLabel: z.string(), portraitAlt: z.string() })
      .optional(),
    work: z.object({ title: z.string(), lead: z.string(), all: link }).optional(),
    capabilities: z.object({ title: z.string(), lead: z.string(), link }).optional(),
    process: z.object({ title: z.string(), image: image().optional(), steps: z.array(titledItem) }).optional(),
    career: z.object({ title: z.string(), body: z.string(), link }).optional(),
    contact: z.object({ title: z.string(), body: z.string(), whatsappLabel: z.string(), emailLabel: z.string() }).optional(),
    // Páginas interiores
    index: z.object({ title: z.string(), lead: z.string() }).optional(),
    case: z.record(z.string(), z.string()).optional(),
    servicesPage: z
      .object({
        title: z.string(),
        lead: z.string(),
        forWho: z.string(),
        receives: z.string(),
        related: z.string(),
        faqTitle: z.string(),
        faq: z.array(z.object({ q: z.string(), a: z.string() })),
      })
      .optional(),
    aboutPage: z
      .object({
        title: z.string(),
        lead: z.string(),
        story: z.array(z.string()),
        facts: z.array(z.object({ value: z.string(), label: z.string() })),
        approach: z.object({ title: z.string(), image: image().optional(), body: z.array(z.string()), link }),
        experienceTitle: z.string(),
        experience: z.array(z.object({ period: z.string(), role: z.string(), company: z.string(), body: z.string() })),
        skillsTitle: z.string(),
        skills: z.array(z.object({ name: z.string(), items: z.array(z.string()) })),
        educationTitle: z.string(),
        education: z.array(z.object({ title: z.string(), place: z.string() })),
      })
      .optional(),
    contactPage: z
      .object({
        title: z.string(),
        lead: z.string(),
        whatsapp: z.string(),
        email: z.string(),
        social: z.string(),
        briefTitle: z.string(),
        brief: z.array(z.string()),
      })
      .optional(),
    notFound: z
      .object({ title: z.string(), body: z.string(), home: z.string(), projects: z.string(), alt: z.string(), altHome: z.string() })
      .optional(),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      // Qué es el proyecto, en minúscula: completa el título de la página («Encanto Amatista: tienda online de joyería»).
      kind: z.string(),
      order: z.number(),
      featured: z.boolean(),
      year: z.number().nullable(),
      categories: z.array(z.string()),
      stack: z.array(z.string()),
      summary: z.string(),
      description: z.string(),
      url: z.url(),
      figma: z.url().nullable(),
      cover: image(),
      detail: image(),
      mobile: image(),
      credit: z.string().optional(),
      project: z.string(),
      challenge: z.string(),
      built: z.array(z.string()),
    }),
});

const services = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/services' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    order: z.number(),
    short: z.string(),
    description: z.string(),
    deliverables: z.array(z.string()),
    forWho: z.string().optional(),
    related: z.array(z.string()).optional(),
    // Imagen de ambiente (decorativa): no representa un proyecto real.
    image: image().optional(),
  }),
});

export const collections = { settings, pages, projects, services };
