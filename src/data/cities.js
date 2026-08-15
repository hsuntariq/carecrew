/**
 * Cities served. Add a new object here and it appears everywhere —
 * the cities grid, the booking form dropdown and the footer.
 */
export const cities = [
  {
    id: 'islamabad',
    name: 'Islamabad',
    blurb: 'Full coverage across all sectors, from F and G series to DHA and Bahria.',
    areas: ['F Sectors', 'G Sectors', 'E-11', 'DHA', 'Bahria Town', 'Gulberg Greens'],
    featured: true,
  },
  {
    id: 'rawalpindi',
    name: 'Rawalpindi',
    blurb: 'Staff available across Saddar, Satellite Town, Chaklala and surrounding areas.',
    areas: ['Saddar', 'Satellite Town', 'Chaklala Scheme', 'Bahria Town', 'Askari'],
    featured: true,
  },
  {
    id: 'lahore',
    name: 'Lahore',
    blurb: 'Serving DHA, Gulberg, Johar Town, Model Town and nearby localities.',
    areas: ['DHA', 'Gulberg', 'Johar Town', 'Model Town', 'Bahria Town', 'Askari'],
    featured: true,
  },
  {
    id: 'karachi',
    name: 'Karachi',
    blurb: 'Coverage across Clifton, DHA, Gulshan, PECHS and North Nazimabad.',
    areas: ['Clifton', 'DHA', 'Gulshan-e-Iqbal', 'PECHS', 'North Nazimabad'],
    featured: true,
  },
];

/** City names for <select> inputs, with an escape hatch. */
export const cityOptions = [...cities.map((c) => c.name), 'Other city'];

export default cities;
