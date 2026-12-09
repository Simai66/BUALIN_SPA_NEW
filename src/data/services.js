// บริการหลักและราคาตามภาพเมนูล่าสุดที่ให้มา
export const services = [
  {
    id: 'relaxing',
    title: 'Relaxation Massage',
    photo: 'photo2',
    bookingUrl: 'https://book.squareup.com/appointments/5btap1cnsywghf/location/L78WC3SYY14NQ/services/ZWBRMP2ZD6TWLMEWO7AROBGY',
    description:
      'A soothing massage with light to medium pressure and warm aromatic essential oils. Choose this treatment if you prefer gentler pressure.',
    items: [
      { duration: '60 Minutes', price: '$95' },
      { duration: '75 Minutes', price: '$115' },
      { duration: '90 Minutes', price: '$135' },
      { duration: '120 Minutes', price: '$180' },
    ],
  },
  {
    id: 'combination',
    title: 'Combination Massage',
    photo: 'photo4',
    bookingUrl: 'https://book.squareup.com/appointments/5btap1cnsywghf/location/L78WC3SYY14NQ/services/UB7RBSE4EQDDL7ZLUWYUAY5P',
    description:
      'This treatment combines traditional Thai massage techniques with a relaxing oil massage using warm coconut oil.',
    items: [
      { duration: '60 Minutes', price: '$95' },
      { duration: '75 Minutes', price: '$115' },
      { duration: '90 Minutes', price: '$135' },
      { duration: '120 Minutes', price: '$180' },
    ],
  },
  {
    id: 'thai',
    title: 'Traditional Thai Massage',
    photo: 'photo_1',
    bookingUrl: 'https://book.squareup.com/appointments/5btap1cnsywghf/location/L78WC3SYY14NQ/services/6R3K376KL7PJXKBFNSQJQIKK',
    description:
      'Traditional Thai massage (Nuad Thai) uses targeted pressure and assisted stretches. Choose this treatment if you prefer firmer pressure and want stretching included in your session.',
    items: [
      { duration: '60 Minutes', price: '$95' },
      { duration: '75 Minutes', price: '$115' },
      { duration: '90 Minutes', price: '$135' },
      { duration: '120 Minutes', price: '$180' },
    ],
  },
];

// บริการเสริม (Add-ons)
export const addons = [
  { title: 'Hot stone', price: '$15' },
  { title: 'Herbal compress', price: '$15' },
];