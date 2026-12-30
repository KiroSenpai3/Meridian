import uiHome from './assets/work/ui-home.jpg'
import uiApply from './assets/work/ui-apply.jpg'
import uiJourney from './assets/work/ui-journey.jpg'
import uiPhone from './assets/work/ui-phone.jpg'
import epHome from './assets/work/ep-home.jpg'
import epJobs from './assets/work/ep-jobs.jpg'
import epContact from './assets/work/ep-contact.jpg'
import epPhone from './assets/work/ep-phone.jpg'
import loome from './assets/work/loome.jpg'
import insect from './assets/work/insect.jpg'
import reload from './assets/work/reload.jpg'

export const TAGLINE = 'We build digital systems that move businesses forward.'

export const services = [
  { id: 'experiences', name: 'Digital Experiences', blurb: 'Websites and landing pages with a clear next step.',
    items: ['Business websites', 'Corporate websites', 'Landing pages', 'Portfolio and product sites', 'Redesigns', 'Responsive development', 'Performance'] },
  { id: 'leads', name: 'Lead Infrastructure', blurb: 'Every enquiry captured and organised.',
    items: ['Lead capture', 'Enquiry workflows', 'CRM setup', 'Lead pipelines', 'Website-to-CRM', 'Notifications'] },
  { id: 'automation', name: 'Business Automation', blurb: 'Less repetitive work, fewer missed follow-ups.',
    items: ['Form-to-CRM', 'Lead assignment', 'Reminders', 'Email acknowledgements', 'Integrations', 'Custom workflows'],
    note: 'Scoped separately from website projects. Built with n8n, Make, Zapier or APIs as appropriate.' },
  { id: 'growth', name: 'Ongoing Growth', blurb: 'Care and improvement after launch.',
    items: ['Maintenance', 'Content updates', 'Monitoring', 'Technical support', 'Usability improvements', 'Automation upkeep'] },
]

export const process = [
  ['Discover', 'Goals and audience'], ['Define', 'Scope and direction'], ['Design', 'Structure and visuals'],
  ['Develop', 'Build and connect'], ['Deliver', 'Test and launch'], ['Support', 'Maintain, where agreed'],
]

export const why = [
  'Design and engineering together.', 'Business objectives first.', 'Built around usability.',
  'Connected systems.', 'Clear, structured delivery.', 'Support beyond launch.',
]

export type Shot = { src: string; width: number; height: number; alt: string }
export type Project = {
  slug: string; name: string; category: string; headline: string; summary: string
  url: string; domain: string; home: Shot; phone: Shot; shots: Shot[]; tags: string[]
}

export const projects: Project[] = [
  { slug: 'universal-india', name: 'Universal India', category: 'Digital Experience',
    headline: 'Building a digital presence for a bigger stage.',
    summary: 'A national pageant organisation, online. Designed and developed by MERIDIAN.',
    url: 'https://universalindia.org/', domain: 'universalindia.org',
    home: { src: uiHome, width: 1354, height: 787, alt: 'Universal India homepage on desktop' },
    phone: { src: uiPhone, width: 320, height: 698, alt: 'Universal India homepage on a phone' },
    shots: [{ src: uiApply, width: 1354, height: 787, alt: 'Universal India registration page' }, { src: uiJourney, width: 1354, height: 787, alt: 'Universal India journey and judging section' }],
    tags: ['Registration form', 'Image slideshow', 'Journey and judging', 'Mobile layout'] },
  { slug: 'epic-br', name: 'EPIC BR', category: 'Digital Platform',
    headline: 'Turning a business idea into a digital experience.',
    summary: 'An HR and recruitment platform in Tanzania. Designed and developed by MERIDIAN.',
    url: 'https://clienteric.vercel.app/', domain: 'clienteric.vercel.app',
    home: { src: epHome, width: 1354, height: 787, alt: 'EPIC BR homepage on desktop' },
    phone: { src: epPhone, width: 320, height: 698, alt: 'EPIC BR homepage on a phone' },
    shots: [{ src: epJobs, width: 1354, height: 520, alt: 'EPIC BR job search with category filters' }, { src: epContact, width: 1354, height: 712, alt: 'EPIC BR contact page' }],
    tags: ['Job search and filters', 'Contact page', 'Account entry points', 'Mobile layout'] },
]

export const concepts = [
  { name: 'loomé', kind: 'Fashion product page', src: loome, width: 2047, height: 1183, alt: 'Concept design: loomé fashion product page' },
  { name: 'Insect', kind: 'Collectible product page', src: insect, width: 1370, height: 791, alt: 'Concept design: insect specimen product page' },
  { name: 'Reload', kind: 'Brand studio landing page', src: reload, width: 1368, height: 791, alt: 'Concept design: Reload brand studio landing page' },
]
