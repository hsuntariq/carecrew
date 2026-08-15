/**
 * ─────────────────────────────────────────────────────────────
 *  CENTRAL IMAGE CONFIGURATION
 * ─────────────────────────────────────────────────────────────
 *  Every photograph on the site is referenced from here so the
 *  owner can swap in real photography without touching a single
 *  component.
 *
 *  TO USE YOUR OWN PHOTOS:
 *    1. Drop the files into  /public/images/
 *    2. Replace the URL below with  '/images/your-file.jpg'
 *
 *  Note on people: we deliberately do NOT use stock photos of
 *  models posing as domestic staff — it reads as fake and it
 *  misrepresents your team. Staff cards use elegant generated
 *  monograms until you add real, consented photos (set the
 *  `photo` field in src/data/staff.js).
 * ─────────────────────────────────────────────────────────────
 */

/** Builds a responsive, compressed Unsplash URL. */
const unsplash = (id, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=72`;

export const images = {
  hero: {
    src: unsplash('1618221195710-dd6b41faaea6', 1400),
    alt: 'Warm, well-kept modern living room with natural light',
  },
  heroSecondary: {
    src: unsplash('1600566753086-00f18fb6b3ea', 900),
    alt: 'Bright, tidy family home interior',
  },
  about: {
    src: unsplash('1616486338812-3dadae4b4ace', 1100),
    alt: 'Neatly arranged and freshly cleaned family living space',
  },
  aboutSecondary: {
    src: unsplash('1615875605825-5eb9bb5d52ac', 800),
    alt: 'Organised shelving and tidy home details',
  },
  trust: {
    src: unsplash('1600607687939-ce8a6c25118c', 1100),
    alt: 'Open-plan kitchen and living area kept spotless',
  },
  cities: {
    src: unsplash('1516156008625-3a9d6067fab5', 1200),
    alt: 'Residential neighbourhood from above',
  },
  services: {
    fullTime: unsplash('1600566753086-00f18fb6b3ea', 700),
    partTime: unsplash('1527515637462-cff94eecc1ac', 700),
    cooking: unsplash('1600607687939-ce8a6c25118c', 700),
    cleaning: unsplash('1584622650111-993a426fbf0a', 700),
    babysitter: unsplash('1616486338812-3dadae4b4ace', 700),
    elderly: unsplash('1618221195710-dd6b41faaea6', 700),
    driver: unsplash('1600585154340-be6161a56a0c', 700),
    office: unsplash('1615875605825-5eb9bb5d52ac', 700),
  },
};

export default images;
