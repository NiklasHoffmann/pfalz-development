export const siteConfig = {
  name: 'Pfalz Development',
  description:
    'Webdesign, Website-Erstellung und lokale SEO-Grundlagen für Unternehmen in der Pfalz - für Neustadt an der Weinstraße, Landau und Umgebung.',
  url: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
  ogImage: '/opengraph-image',
  contact: {
    email: 'kontakt@pfalz-development.de',
    imprintEmail: 'impressum@pfalz-development.de',
    privacyEmail: 'datenschutz@pfalz-development.de',
    phoneDisplay: '+49 179 1565808',
    phoneHref: '+491791565808',
    whatsAppDisplay: '+49 179 1565808',
    // Phone, WhatsApp and email are public in the imprint anyway, so hiding
    // them behind the Turnstile check only added friction for visitors. The
    // contact form keeps its own Turnstile check either way.
    protectDirectContact: false,
  },
  links: {
    github: 'https://github.com/NiklasHoffmann/pfalz-development',
    googleBusiness: 'https://share.google/EYhKT6odS1PY5VPYN',
  },
  creator: {
    name: 'Niklas Hoffmann',
    url: 'https://github.com/NiklasHoffmann',
  },
};

export type SiteConfig = typeof siteConfig;
