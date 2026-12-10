import heroFeastImg from '../assets/images/hero-feast.jpg';
import riadInteriorImg from '../assets/images/riad-interior.jpg';
import chickenTagineImg from '../assets/images/chicken-tagine.jpg';
import royalCouscousImg from '../assets/images/royal-couscous.jpg';
import mintTeaImg from '../assets/images/mint-tea.jpg';
import pastillaTeaImg from '../assets/images/pastilla-tea.jpg';

export const GALLERY_ITEMS = [
  {
    id: 'table-decoration',
    category: 'Ambiance',
    title: 'Moroccan Table Decoration',
    caption:
      'Candlelit cream linen tables dressed with hand-hammered brass lanterns and gold accents.',
    image: heroFeastImg,
    span: 'wide',
  },
  {
    id: 'restaurant-interior',
    category: 'Architecture',
    title: 'Traditional Moroccan Restaurant Interior',
    caption:
      'Soaring keyhole arches, emerald zellij mosaic walls, and warm lantern glow at dusk.',
    image: riadInteriorImg,
    span: 'tall',
  },
  {
    id: 'chicken-tagine',
    category: 'Culinary Craft',
    title: 'Chicken Tagine',
    caption:
      'Slow-simmered in glazed Safi clay with Marrakech preserved lemons, saffron, and olives.',
    image: chickenTagineImg,
    span: 'normal',
  },
  {
    id: 'moroccan-couscous',
    category: 'Heritage Dish',
    title: 'Moroccan Couscous',
    caption:
      'Hand-rolled semolina steamed three times over seven seasonal vegetables and fragrant broth.',
    image: royalCouscousImg,
    span: 'normal',
  },
  {
    id: 'mint-tea',
    category: 'Hospitality',
    title: 'Traditional Moroccan Mint Tea',
    caption:
      'Ceremonial nana mint tea poured tableside from an engraved silver teapot.',
    image: mintTeaImg,
    span: 'normal',
  },
  {
    id: 'moroccan-pastilla',
    category: 'Royal Recipe',
    title: 'Moroccan Pastilla',
    caption:
      'Flaky golden warqa pastry layered with saffron poultry, toasted almonds, and cinnamon.',
    image: pastillaTeaImg,
    span: 'wide',
  },
];
