/**
 * Single source of truth for the brand facts that JS behavior — not just
 * markup — needs to read. Content that's purely presentational stays in
 * index.html; this model exists only for the data that a Service/Component
 * actually computes something from (map links, tenure).
 */
export const BrandProfile = Object.freeze({
  name: 'AR PRIME Motion',
  tagline: 'Fueled by passion and determination.',
  phone: '+639670367123',
  email: 'arprimemotion@gmail.com',
  messenger: 'AR PRIME Motion',
  address: '5th floor RCJ Business Center, Ortigas Ave Corner Country Side, Pasig, Philippines',
  established: '2023-12-22',
});
