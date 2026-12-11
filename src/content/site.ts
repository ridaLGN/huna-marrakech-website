// ------------------------------------------------------------------
// HUNA — central content file.
// Every text, link, photo and promotion on the site is defined here.
//
// Photos are referenced by key "<folder>/<file name>" from images-src/.
//   huna/...          real HUNA photos (from @hunamarrakech)
//   placeholders/...  TEMPORARY premium photos: replace with real HUNA shots
// After adding or changing a photo in images-src/, run `npm run images`.
// ------------------------------------------------------------------

export const brand = {
  name: 'HUNA',
  tagline: 'Specialty coffee, Brunch & a little something sweet.',
  slogan: "You'll understand when you taste it.",
  instagramHandle: '@hunamarrakech',
  instagramUrl: 'https://www.instagram.com/hunamarrakech/',
  address: {
    street: '49 Rue Khalid Ben Oualid',
    neighbourhood: 'Guéliz',
    city: 'Marrakech',
    country: 'Morocco',
  },
  // Directions link published in HUNA's Instagram bio
  mapsUrl: 'https://maps.app.goo.gl/kf5GJojKivTPGFdB8',
  mapsEmbed:
    'https://www.google.com/maps?q=Huna%2C%2049%20Rue%20Khalid%20Ben%20Oualid%2C%20Gu%C3%A9liz%2C%20Marrakech&output=embed',
  hours: { open: '09:30', close: '21:00', days: 'Open 7 days a week', timeZone: 'Africa/Casablanca' },
} as const;

export const nav = [
  { label: 'Home', href: '#top' },
  { label: 'Our Menu', href: '#menu' },
  { label: 'Our Story', href: '#story' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#visit' },
] as const;

export const hero = {
  headline: ['Good coffee.', 'Good mood.', 'Huna.'],
  text: 'Specialty coffee, beautiful brunches and a little something sweet. Your new favorite spot in Marrakech.',
  primaryCta: { label: 'Explore our menu', href: '#menu' },
  secondaryCta: { label: 'Come visit us', href: '#visit' },
  image: { key: 'placeholders/hero-latte-pour', alt: 'Barista pouring latte art into a cup of specialty coffee' },
};

export const intro = {
  eyebrow: 'Our story',
  headline: 'A little more than coffee.',
  text: 'At HUNA, every cup, every plate and every little detail is made to make your day a little better. Come for the coffee, stay for the feeling.',
  image: { key: 'placeholders/intro-espresso', alt: 'A cortado on a sunlit table with soft shadows' },
  detail: { key: 'huna/interior-guest', alt: 'A guest at a steel table next to the burgundy zellige bar inside HUNA' },
  facts: [
    { label: 'Open', value: '7/7' },
    { label: 'Hours', value: '09:30 – 21:00' },
    { label: 'Neighbourhood', value: 'Guéliz' },
  ],
};

export type MenuCategory = {
  id: string;
  number: string;
  title: string;
  description: string;
  tab: MenuTab;
  image: { key: string; alt: string };
};
export type MenuTab = 'coffee' | 'signatures' | 'brunch' | 'breakfast' | 'sweet';

export const categories: MenuCategory[] = [
  {
    id: 'coffee',
    number: '01',
    title: 'Specialty Coffee',
    description: 'From a short espresso to a silky flat white, hot or iced. Pulled with care, cup after cup.',
    tab: 'coffee',
    image: { key: 'placeholders/cat-coffee', alt: 'Espresso portafilter, coffee beans and a latte with latte art' },
  },
  {
    id: 'matcha',
    number: '02',
    title: 'Matcha & Signature Drinks',
    description: 'Matcha, ube, sesame, speculoos, peanut butter and coco water. Our most colourful cups.',
    tab: 'signatures',
    image: { key: 'placeholders/cat-matcha', alt: 'Matcha latte with leaf latte art' },
  },
  {
    id: 'brunch',
    number: '03',
    title: 'Brunch',
    description: 'Avocado toast with halloumi, the Moroccan breakfast with msemen and baghrir, pancakes and bowls.',
    tab: 'brunch',
    image: { key: 'placeholders/cat-brunch', alt: 'Avocado toast topped with a fried egg' },
  },
  {
    id: 'sandwiches',
    number: '04',
    title: 'Sandwiches',
    description: 'The Huna Melt: pulled beef, melting comté and homemade chakchouka on toasted sourdough. And our bagel bresaola.',
    tab: 'brunch',
    image: { key: 'placeholders/cat-sandwiches', alt: 'Toasted sandwich cut in half' },
  },
  {
    id: 'desserts',
    number: '05',
    title: 'Homemade Desserts',
    description: 'Banana bread, maple & walnut cake and the cake of the day. A little something sweet.',
    tab: 'sweet',
    image: { key: 'placeholders/cat-desserts', alt: 'Slice of homemade chocolate cake' },
  },
];

// ------------------------------------------------------------------
// PROMOTIONS
// Only promotions with `active: true` are shown.
// `price` / `oldPrice` / `schedule` are optional: leave them out for
// a campaign without a confirmed offer.
// ------------------------------------------------------------------
export type Promotion = {
  id: string;
  active: boolean;
  campaign: string;
  title: string;
  /** Optional manual line breaks for the big headline */
  titleLines?: string[];
  subtitle: string;
  description: string;
  items?: string[];
  price?: string;
  oldPrice?: string;
  schedule?: string;
  cta: { label: string; href: string };
  image: { key: string; alt: string };
  stickers?: { key: string; alt: string; label?: string }[];
  theme: 'burgundy' | 'cream' | 'matcha';
};

export const promotions: Promotion[] = [
  {
    id: 'coffee-break-530',
    active: true,
    campaign: 'Campaign 01',
    title: 'The 5:30 Coffee Break',
    titleLines: ['The 5:30', 'Coffee break'],
    subtitle: 'Your new favorite evening ritual at Huna.',
    description: 'Because evenings are better with a warm latte & a slice of homemade cake.',
    items: ['1 Hot latte', '1 Slice of homemade cake', 'Banana bread or maple & walnut cake, your choice'],
    price: '45 MAD',
    oldPrice: '58 MAD',
    schedule: 'Every day from 5:30 PM',
    cta: { label: 'Come at 5:30', href: '#visit' },
    image: { key: 'placeholders/promo-latte', alt: 'Hot latte with latte art seen from above' },
    stickers: [
      { key: 'huna/walnut-cake', alt: 'HUNA maple & walnut cake on a steel tray', label: 'maple & walnut' },
      { key: 'huna/banana-bread', alt: 'HUNA homemade banana bread', label: 'banana bread' },
    ],
    theme: 'burgundy',
  },
  {
    id: 'brunch-moment',
    active: true,
    campaign: 'Campaign 02',
    title: 'Your Brunch Moment',
    subtitle: 'Savory, sweet, or both.',
    description: 'Pancakes with beef bacon and maple syrup, the Huna toast, the Moroccan breakfast. Pull up a stool and take your time.',
    cta: { label: 'See the brunch menu', href: '#menu-board' },
    image: { key: 'placeholders/promo-brunch', alt: 'Stack of pancakes with fruit and syrup' },
    theme: 'cream',
  },
  {
    id: 'matcha-moment',
    active: true,
    campaign: 'Campaign 03',
    title: 'Your Matcha Moment',
    subtitle: 'Green, layered, iced.',
    description: 'Matcha latte, coco water matcha and our ube & sesame lattes. Made to be sipped, and photographed.',
    cta: { label: 'Discover the drinks', href: '#menu-board' },
    image: { key: 'placeholders/promo-matcha', alt: 'Matcha latte with latte art' },
    stickers: [
      { key: 'huna/iced-matcha', alt: 'HUNA iced matcha latte in a branded cup' },
      { key: 'huna/sesame-ube', alt: 'HUNA sesame latte and ube latte' },
    ],
    theme: 'matcha',
  },
];

// ------------------------------------------------------------------
// GALLERY — "The HUNA Experience" (real photos from @hunamarrakech)
// ------------------------------------------------------------------
export const gallery: { key: string; alt: string; caption: string }[] = [
  { key: 'huna/storefront', alt: 'HUNA storefront with large windows on Rue Khalid Ben Oualid', caption: 'Come on in' },
  { key: 'huna/latte-pour', alt: 'Espresso poured over an iced latte in a HUNA cup', caption: 'Iced latte' },
  { key: 'huna/moroccan-breakfast', alt: 'Moroccan breakfast with msemen, baghrir, omelette and spreads', caption: 'Moroccan breakfast' },
  { key: 'huna/matcha-tiles', alt: 'Iced matcha held against the burgundy zellige wall', caption: 'Matcha moment' },
  { key: 'huna/counter-lamp', alt: 'Steel counter with a lamp and the HUNA menu', caption: 'The counter' },
  { key: 'huna/huna-melt', alt: 'The Huna melt with pulled beef and melted cheese on sourdough', caption: 'The Huna melt' },
  { key: 'huna/sesame-ube', alt: 'Sesame latte and ube latte on a steel tray', caption: 'Sesame & ube' },
  { key: 'huna/walnut-cake', alt: 'Maple and walnut cake with cream topping', caption: 'Homemade cake' },
  { key: 'huna/sign', alt: 'HUNA hanging sign outside the café', caption: 'Look for the sign' },
  { key: 'huna/dalgona', alt: 'Iced dalgona latte with whipped coffee mousse', caption: 'Iced dalgona' },
  { key: 'huna/tables-top', alt: 'Round walnut tables and steel stools seen from above', caption: 'Your table' },
  { key: 'huna/pancakes-bacon', alt: 'Pancakes with fried eggs, beef bacon and maple syrup', caption: 'Pancakes bacon' },
];

// ------------------------------------------------------------------
// INSTAGRAM WALL
// Real photos from the feed. To link a tile to a specific post, add its
// URL as `permalink`; otherwise it opens the profile.
// ------------------------------------------------------------------
export const instagramPosts: { key: string; alt: string; permalink?: string }[] = [
  { key: 'huna/drinks-grid', alt: 'Grid of HUNA coffees and iced drinks on burgundy tiles' },
  { key: 'huna/coffee-break-530', alt: 'The 5:30 coffee break offer poster' },
  { key: 'huna/bagel-matcha', alt: 'Bagel and matcha on steel stools' },
  { key: 'huna/entrance-guest', alt: 'Guest at the entrance of HUNA' },
  { key: 'huna/matcha-cappuccino', alt: 'Matcha and cappuccino on a steel tray' },
  { key: 'huna/tarts', alt: 'Tarts on a walnut table' },
  { key: 'huna/iced-water', alt: 'Iced drink in a HUNA cup by the window' },
  { key: 'huna/brand-coffee-brunch-more', alt: 'HUNA: Coffee, brunch & more' },
];
