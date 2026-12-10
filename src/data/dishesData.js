import lambTagineImg from '../assets/images/lamb-tagine.jpg';
import royalCouscousImg from '../assets/images/royal-couscous.jpg';
import pastillaTeaImg from '../assets/images/pastilla-tea.jpg';
import moroccanPastriesImg from '../assets/images/moroccan-pastries.jpg';

export const POPULAR_DISHES = [
  {
    id: 'mrouzia-tagine',
    name: 'Mrouzia Lamb Shank Tagine',
    category: 'Clay-Pot Signature',
    price: '195 MAD',
    prepNote: 'Slow-braised 7 hours',
    image: lambTagineImg,
    description:
      'Fall-off-the-bone Atlas lamb glazed in Taliouine saffron, caramelized prunes, roasted Marcona almonds, and toasted sesame.',
  },
  {
    id: 'royal-couscous',
    name: 'Dar Al Maghrib Royal Couscous',
    category: 'Friday & Nightly Tradition',
    price: '185 MAD',
    prepNote: 'Steamed three times',
    image: royalCouscousImg,
    description:
      'Feather-light hand-rolled semolina crowned with spiced farm chicken, sweet caramelized tfaya onions, chickpeas, and saffron broth.',
  },
  {
    id: 'fes-pastilla',
    name: 'Fes Golden Pastilla & Atay',
    category: 'Heritage Recipe',
    price: '190 MAD',
    prepNote: 'Crisp layered warqa',
    image: pastillaTeaImg,
    description:
      'Delicate golden pastry filled with saffron-spiced poultry and orange-blossom almond praline, paired with ceremonial nana mint tea.',
  },
  {
    id: 'patisserie-platter',
    name: 'Imperial Patisserie Brass Tray',
    category: 'Artisanal Sweets',
    price: '95 MAD',
    prepNote: 'Handcrafted daily',
    image: moroccanPastriesImg,
    description:
      'Delicate almond gazelle horns, sesame honey chebakia, and crisp pistachio briouats scented with Moroccan orange blossom.',
  },
];
