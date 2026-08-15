/**
 * ─────────────────────────────────────────────────────────────
 *  CARE CREW MAID — CENTRAL BUSINESS CONFIGURATION
 * ─────────────────────────────────────────────────────────────
 *  This is the ONLY file you need to edit to change contact
 *  details, hours, stats or social links across the whole site.
 *  Nothing below is hardcoded anywhere else in the components.
 * ─────────────────────────────────────────────────────────────
 */

export const businessConfig = {
  name: 'Care Crew Maid',
  shortName: 'Care Crew',
  tagline: 'Reliable domestic staff, matched to your needs.',
  description:
    'Care Crew Maid connects families and businesses across Pakistan with professional, carefully screened domestic staff.',

  // ── Contact ───────────────────────────────────────────────
  // `phone` is what customers see. `phoneDial` is used in tel: links.
  phone: '+92 347 5133101',
  phoneDial: '+923475133101',

  // WhatsApp number in international format WITHOUT + or spaces.
  whatsapp: '923475133101',

  email: 'carecrewmaidsagency@gmail.com',

  // ── Hours ─────────────────────────────────────────────────
  hours: [
    { days: 'Monday – Saturday', time: '9:00 AM – 9:00 PM' },
    { days: 'Sunday', time: '11:00 AM – 7:00 PM' },
  ],
  // Shown next to the phone number as a support promise.
  supportNote: 'WhatsApp enquiries answered 7 days a week',

  // ── Location ──────────────────────────────────────────────
  // Used for LocalBusiness structured data. Update when you have
  // a public office address you want listed.
  address: {
    street: '',
    locality: 'Islamabad',
    region: 'Islamabad Capital Territory',
    postalCode: '',
    country: 'PK',
  },

  // ── Web ───────────────────────────────────────────────────
  // Replace with your live domain before launch.
  siteUrl: 'https://carecrewmaid.com',

  social: {
    facebook: '',
    instagram: '',
    tiktok: '',
    linkedin: '',
  },

  // ── Headline statistics ───────────────────────────────────
  // These are PLACEHOLDERS. Replace with your real numbers before
  // launch, or delete any entry you cannot substantiate.
  stats: [
    { value: 500, suffix: '+', label: 'Families Served' },
    { value: 1000, suffix: '+', label: 'Successful Placements' },
    { value: 4, suffix: '', label: 'Major Cities' },
    { value: 24, suffix: '/7', label: 'Customer Support', raw: '24/7' },
  ],
};

/** Default WhatsApp opener used by generic "WhatsApp Us" buttons. */
export const whatsappMessages = {
  general:
    'Assalamualaikum, I am interested in hiring a maid through Care Crew Maid. I would like to know more about your services.',
  service: (serviceName) =>
    `Assalamualaikum, I am interested in your ${serviceName} service. Please share the available options.`,
  staff: (staffName, role) =>
    `Assalamualaikum, I saw the profile of ${staffName} (${role}) on your website. Is this person available?`,
  city: (cityName) =>
    `Assalamualaikum, I am looking for domestic staff in ${cityName}. Please share the available options.`,
  callback: 'Assalamualaikum, I would like to request a callback from the Care Crew team.',
};

export default businessConfig;
