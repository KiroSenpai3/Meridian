const env = import.meta.env
export const SITE_URL: string = env.VITE_SITE_URL || 'https://madebymeridian.in'
export const ENDPOINT: string = env.VITE_ENQUIRY_ENDPOINT || ''
export const EMAIL: string = env.VITE_CONTACT_EMAIL || 'madebymeridian.in@gmail.com'
export const INSTAGRAM: string = env.VITE_INSTAGRAM_URL || 'https://www.instagram.com/madebymeridian.in/'
export const BOOKING_URL: string = env.VITE_BOOKING_URL || 'https://cal.com/meridian-qdia4f'
// digits only with country code, e.g. 919876543210. The button stays hidden while this is empty.
export const WHATSAPP: string = env.VITE_WHATSAPP || ''
