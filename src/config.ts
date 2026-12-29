const env = import.meta.env
export const SITE_URL: string = env.VITE_SITE_URL || 'https://madebymeridian.in'
export const ENDPOINT: string = env.VITE_ENQUIRY_ENDPOINT || ''
export const EMAIL: string = env.VITE_CONTACT_EMAIL || 'madebymeridian.in@gmail.com'
export const INSTAGRAM: string = env.VITE_INSTAGRAM_URL || 'https://www.instagram.com/madebymeridian.in/'
