# Care Crew Maid

Marketing and lead-generation website for **Care Crew Maid** — professional domestic staff
services in Pakistan (Islamabad, Rawalpindi, Lahore, Karachi).

React + Vite + Tailwind CSS + Framer Motion + Lucide icons. No backend required to run.

---

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build into /dist
npm run preview  # preview the production build
```

---

## The three files you will actually edit

### 1. `src/config/business.js` — contact details & stats

Phone, WhatsApp number, email, working hours, social links and the headline statistics all
live here. Change them once and they update everywhere on the site, including the
LocalBusiness structured data used by Google.

```js
phone: '+92 347 5133101',   // shown to customers
phoneDial: '+923475133101', // used in tel: links
whatsapp: '923475133101',   // international format, no + or spaces
email: 'carecrewmaidsagency@gmail.com',
```

> The `stats` array (500+ families, 1,000+ placements, …) is **placeholder data**.
> Replace it with your real numbers, or delete any entry you cannot substantiate.

### 2. `src/config/images.js` — photography

Every photo is referenced from this one file. To use your own:

1. Put the files in `public/images/`
2. Change the URL to `/images/your-file.jpg`

The stock URLs currently in place are **placeholders** showing homes and interiors. They
should be replaced with photographs of your own work before launch.

**On photos of people:** staff cards deliberately use generated monogram tiles rather than
stock photos of models. Stock people read as fake and they misrepresent who will actually
arrive at a customer's door. When you have real, consented photographs, set the `photo`
field on a staff member in `src/data/staff.js` and the card will use it automatically.

### 3. `src/data/*.js` — content

| File | Contains |
| --- | --- |
| `services.js` | The eight services, their descriptions, inclusions and options |
| `cities.js` | Cities and areas served — add one and it appears in the grid, footer and booking form |
| `staff.js` | Example staff profiles (**placeholder** — shaped like a future API response) |
| `testimonials.js` | Customer reviews (**placeholder** — replace with real, permitted reviews) |
| `faqs.js` | FAQ accordion, also feeds FAQPage structured data |
| `content.js` | How-it-works steps, trust pillars, verification steps, values |

---

## Connecting a backend later

Every submission passes through **one file**: `src/services/bookingService.js`.

`submitBooking()` and `submitCallback()` currently validate the payload, pause briefly so
the loading state is honest, and store a copy in `localStorage`. Each has a clearly marked
block to replace with your API call — Firebase, Supabase, Laravel, Node, anything:

```js
const res = await fetch('/api/bookings', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(payload),
});
```

No component changes are needed. `buildBookingPayload()` already shapes the form state into
a clean, nested object ready to store.

---

## Before you launch

- [ ] Replace `siteUrl` in `src/config/business.js` with your real domain
- [ ] Update the canonical URL and Open Graph URLs in `index.html`
- [ ] Add a 1200×630 share image at `public/og-image.jpg`
- [ ] Update the sitemap URL in `public/robots.txt`
- [ ] Replace the placeholder statistics with real numbers
- [ ] Replace the placeholder testimonials with real reviews
- [ ] Replace the placeholder photography
- [ ] Have the Privacy Policy and Terms reviewed, then replace the text in
      `src/components/modals/LegalModal.jsx`
- [ ] Add your social media links in `src/config/business.js` (empty links are hidden
      automatically, so the footer icons only appear once you fill them in)

### A note on trust claims

The verification copy in `src/data/content.js` describes only checks that are actually
performed: in-person interviews, CNIC verification, experience checks and conduct briefing.
It deliberately avoids claims like "police verified", which carry legal weight in Pakistan.
If you add such a claim, make sure you carry out that process and can evidence it.

---

## Project structure

```
src/
  components/
    booking/    Multi-step booking modal and its steps
    layout/     Navbar, mobile menu, footer, floating CTAs, preloader, cursor
    modals/     Service, staff, callback and legal dialogs
    popups/     Welcome and exit-intent prompts
    ui/         Button, Modal, form fields, Accordion, Avatar, Counter, Reveal, Toasts
  config/       business.js, images.js  ← owner-editable
  context/      UIProvider — modal and toast state
  data/         services, cities, staff, testimonials, faqs, content
  hooks/        scroll, media queries, focus trap, count-up, exit intent
  seo/          LocalBusiness + FAQPage structured data
  sections/     The homepage sections, in page order
  services/     bookingService.js  ← the backend seam
  utils/        whatsapp, validation, motion variants, classnames
```

---

## Accessibility & motion

- Semantic landmarks, a skip link, and labelled form fields throughout
- Dialogs trap focus, close on Escape and on backdrop click, and return focus to the trigger
- Inline, screen-reader-announced validation errors — no browser `alert()`
- Every animation respects `prefers-reduced-motion`: movement is replaced with a plain
  fade, counters jump straight to their value, and the preloader is shortened

## Responsive behaviour

Fluid typography and spacing via `clamp()` mean the layout scales continuously rather than
jumping at breakpoints. Verified from 320 px through to ultra-wide with no horizontal
overflow. On phones a fixed bottom bar keeps **WhatsApp · Call · Book Now** within thumb
reach; on desktop the floating WhatsApp button takes over.
