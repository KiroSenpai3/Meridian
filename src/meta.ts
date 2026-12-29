import { projects } from './data'
export const meta: Record<string, [string, string]> = {
  '/': ['MERIDIAN — Websites, lead infrastructure and automation', 'MERIDIAN brings together design, development and connected business systems to help businesses establish their presence and capture opportunities.'],
  '/services': ['Services — MERIDIAN', 'Websites and landing pages, lead capture and CRM setup, business automation, and ongoing support.'],
  '/work': ['Selected work — MERIDIAN', 'Client projects and clearly labelled independent design explorations by MERIDIAN.'],
  '/about': ['About — MERIDIAN', 'A founder-led digital business where design meets engineering.'],
  '/contact': ['Start a project — MERIDIAN', 'Tell us what you are building and how we can help.'],
  '/work/concepts': ['Concept designs — MERIDIAN', 'Independent landing-page design explorations by MERIDIAN.'],
  ...Object.fromEntries(projects.map(p => [`/work/${p.slug}`, [`${p.name} — MERIDIAN`, p.summary] as [string, string]])),
}
