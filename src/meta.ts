import { projects } from './data'
export const meta: Record<string, [string, string]> = {
  '/': ['MERIDIAN | Made by Meridian: websites and digital systems', 'Made by Meridian (madebymeridian.in) builds websites, booking and enquiry systems and automation for cafés, restaurants, bars and growing businesses.'],
  '/demo': ['Café demo (concept) — MERIDIAN', 'Try a concept café website with an online menu and a demo table request.'],
  '/services': ['Services — MERIDIAN', 'Websites and landing pages, lead capture and CRM setup, business automation, and ongoing support.'],
  '/services/websites': ['Websites — MERIDIAN', 'Business websites, landing pages and redesigns, designed and developed by MERIDIAN.'],
  '/services/systems': ['Digital systems — MERIDIAN', 'Lead capture, CRM connections and business automation.'],
  '/services/cafes': ['For cafés, restaurants and bars — MERIDIAN', 'Online menus, table QR codes, booking requests and party enquiries for hospitality businesses.'],
  '/approach': ['Approach — MERIDIAN', 'How a project runs: what happens at each step, what we need from you and what you get.'],
  '/work': ['Selected work — MERIDIAN', 'Client projects and clearly labelled independent design explorations by MERIDIAN.'],
  '/about': ['About — MERIDIAN', 'About Made by Meridian, a founder-led digital business where design meets engineering.'],
  '/contact': ['Book a call — MERIDIAN', 'Book a call or send a short enquiry about your café, restaurant or bar.'],
  '/work/concepts': ['Concept designs — MERIDIAN', 'Independent landing-page design explorations by MERIDIAN.'],
  ...Object.fromEntries(projects.map(p => [`/work/${p.slug}`, [`${p.name} — MERIDIAN`, p.summary] as [string, string]])),
}
