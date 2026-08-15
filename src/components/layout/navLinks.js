/** Single source of truth for navigation + scroll-spy section ids. */
export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'how-it-works', label: 'How It Works' },
  { id: 'about', label: 'About Us' },
  { id: 'why-us', label: 'Why Choose Us' },
  { id: 'faqs', label: 'FAQs' },
  { id: 'contact', label: 'Contact' },
];

export const navSectionIds = navLinks.map((link) => link.id);

/** Smoothly scrolls to a section, accounting for the sticky navbar. */
export function scrollToSection(id) {
  const target = document.getElementById(id);
  if (!target) return;

  const navHeight =
    parseInt(
      getComputedStyle(document.documentElement).getPropertyValue('--nav-height'),
      10
    ) || 72;

  const top = target.getBoundingClientRect().top + window.scrollY - navHeight - 8;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  window.scrollTo({ top, behavior: prefersReduced ? 'auto' : 'smooth' });
}
