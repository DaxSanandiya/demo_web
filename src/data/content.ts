/**
 * SOLACE page content.
 *
 * Everything on this site is fictional demo copy. Prices, hours, address and
 * contact details are intentionally marked as placeholders in the UI.
 */

export type NavLink = {
  label: string
  href: string
}

export const navLinks: NavLink[] = [
  { label: 'Menu', href: '#menu' },
  { label: 'Story', href: '#story' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Visit', href: '#visit' },
]

export type FeaturedItem = {
  id: string
  index: string
  name: string
  description: string
  price: string
  tag: string
  image?: {
    src: string
    srcSet: string
    width: number
    height: number
    alt: string
  }
}

const img = (
  name: string,
  width: number,
  height: number,
  alt: string,
) => ({
  src: `/images/${name}-${width}.webp`,
  srcSet: `/images/${name}-720.webp 720w, /images/${name}-1080.webp 1080w`,
  width,
  height,
  alt,
})

export const featuredItems: FeaturedItem[] = [
  {
    id: 'espresso-tonic',
    index: '01',
    name: 'Persimmon Espresso',
    description:
      'A short, bright espresso over ice with a slow citrus bloom. Sharp at first, soft by the last sip.',
    price: '₹180',
    tag: 'Signature',
    image: img(
      'menu-espresso',
      720,
      900,
      'Coffee beans, ground coffee and a small cup with heart latte art on a wooden board',
    ),
  },
  {
    id: 'cardamom-flat-white',
    index: '02',
    name: 'Cardamom Flat White',
    description:
      'Silky milk, a restrained shot of coffee and green cardamom warmth. Served in a small ceramic cup.',
    price: '₹220',
    tag: 'House favourite',
  },
  {
    id: 'butter-croissant',
    index: '03',
    name: 'Butter Croissant',
    description:
      'Deeply laminated, crisp at the edges and still warm when the first batch comes out.',
    price: '₹140',
    tag: 'From the oven',
    image: img(
      'menu-croissant',
      720,
      900,
      'Golden butter croissants arranged close together on a baking surface',
    ),
  },
  {
    id: 'cocoa-biscuit',
    index: '04',
    name: 'Cocoa Biscuit',
    description: 'Dark cocoa, a pinch of salt and a wide dunking surface.',
    price: '₹120',
    tag: 'With coffee',
    image: img(
      'gallery-biscuit',
      720,
      540,
      'A small round biscuit beside a cup of coffee',
    ),
  },
]

export type MenuSection = {
  title: string
  note: string
  items: Array<{ name: string; detail: string; price: string }>
}

export const fullMenu: MenuSection[] = [
  {
    title: 'Espresso',
    note: 'Short & focused',
    items: [
      { name: 'Espresso', detail: 'Single / double', price: '₹120 / 160' },
      { name: 'Flat white', detail: 'Whole milk or oat', price: '₹220' },
      { name: 'Cappuccino', detail: 'Dry foam, dusted cocoa', price: '₹210' },
      { name: 'Iced latte', detail: 'Over ice, long pour', price: '₹240' },
    ],
  },
  {
    title: 'Slow bar',
    note: 'Poured to order',
    items: [
      { name: 'Filter coffee', detail: 'Rotating demo bean', price: '₹230' },
      { name: 'Cold brew', detail: 'Steeped overnight', price: '₹200' },
      { name: 'Matcha latte', detail: 'Hot or iced', price: '₹250' },
      { name: 'Steamed milk', detail: 'With honey or cocoa', price: '₹160' },
    ],
  },
  {
    title: 'Alongside',
    note: 'Baked & simple',
    items: [
      { name: 'Butter croissant', detail: 'Baked in batches', price: '₹140' },
      { name: 'Cardamom bun', detail: 'Soft, spiced glaze', price: '₹150' },
      { name: 'Cocoa biscuit', detail: 'Salted, dunkable', price: '₹120' },
      { name: 'Fruit toast', detail: 'With cultured butter', price: '₹180' },
    ],
  },
]

export type GalleryImage = {
  id: string
  src: string
  srcSet: string
  width: number
  height: number
  alt: string
  caption: string
  className: string
}

export const galleryImages: GalleryImage[] = [
  {
    id: 'room',
    src: '/images/gallery-interior-720.webp',
    srcSet: '/images/gallery-interior-720.webp 720w, /images/gallery-interior-1080.webp 1080w',
    width: 720,
    height: 900,
    alt: 'Warm cafe interior with tables, chairs and soft daylight',
    caption: 'The room',
    className: 'gallery__item--room',
  },
  {
    id: 'pastry',
    src: '/images/gallery-pastry-720.webp',
    srcSet: '/images/gallery-pastry-720.webp 720w, /images/gallery-pastry-1080.webp 1080w',
    width: 720,
    height: 720,
    alt: 'Close view of a golden flaky pastry',
    caption: 'Layers',
    className: 'gallery__item--pastry',
  },
  {
    id: 'biscuit',
    src: '/images/gallery-biscuit-720.webp',
    srcSet: '/images/gallery-biscuit-720.webp 720w, /images/gallery-biscuit-1080.webp 1080w',
    width: 720,
    height: 540,
    alt: 'A biscuit beside a warm drink on a table',
    caption: 'Something sweet',
    className: 'gallery__item--biscuit',
  },
  {
    id: 'matcha',
    src: '/images/gallery-matcha-720.webp',
    srcSet: '/images/gallery-matcha-720.webp 720w, /images/gallery-matcha-1080.webp 1080w',
    width: 720,
    height: 960,
    alt: 'A green matcha drink prepared with milk',
    caption: 'Green hour',
    className: 'gallery__item--matcha',
  },
  {
    id: 'espresso',
    src: '/images/menu-espresso-720.webp',
    srcSet: '/images/menu-espresso-720.webp 720w, /images/menu-espresso-1080.webp 1080w',
    width: 720,
    height: 900,
    alt: 'Coffee grounds, beans and a cup with latte art on a wooden counter',
    caption: 'Before service',
    className: 'gallery__item--espresso',
  },
]

export const visitDetails = {
  addressLines: ['[Placeholder address]', 'Ahmedabad, India'],
  hours: ['[Placeholder hours]', 'Days and times to be confirmed'],
  phone: '+91 ••••• •••••',
  phoneNote: 'Demo placeholder — no number connected',
  directionsUrl:
    'https://www.google.com/maps/search/?api=1&query=coffee+cafe+Ahmedabad',
  instagramUrl: 'https://www.instagram.com/',
}
