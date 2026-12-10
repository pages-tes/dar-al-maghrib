import hariraImg from '../assets/images/harira.jpg';
import zaaloukImg from '../assets/images/zaalouk.jpg';
import taktoukaImg from '../assets/images/taktouka.jpg';
import briouatesImg from '../assets/images/briouates.jpg';
import chickenTagineImg from '../assets/images/chicken-tagine.jpg';
import beefPruneTagineImg from '../assets/images/lamb-tagine.jpg';
import couscousImg from '../assets/images/royal-couscous.jpg';
import pastillaImg from '../assets/images/pastilla-tea.jpg';
import chebakiaImg from '../assets/images/moroccan-pastries.jpg';
import msemenImg from '../assets/images/msemen-honey.jpg';
import orangeSaladImg from '../assets/images/orange-salad.jpg';
import mintTeaImg from '../assets/images/mint-tea.jpg';
import orangeJuiceImg from '../assets/images/orange-juice.jpg';
import avocadoSmoothieImg from '../assets/images/avocado-smoothie.jpg';

export const MENU_CATEGORIES = [
  { id: 'all', label: 'All Dishes' },
  { id: 'starters', label: 'Moroccan Starters' },
  { id: 'mains', label: 'Main Dishes' },
  { id: 'desserts', label: 'Desserts' },
  { id: 'drinks', label: 'Drinks' },
];

export const MENU_ITEMS = [
  // 1. Moroccan Starters
  {
    id: 'moroccan-harira',
    category: 'starters',
    categoryLabel: 'Moroccan Starters',
    name: 'Moroccan Harira',
    price: '65 MAD',
    tag: 'Traditional Soup',
    image: hariraImg,
    description:
      'Velvety heirloom tomato, lentil, and chickpea soup perfumed with ginger, saffron, and fresh cilantro, served with Medjool dates.',
  },
  {
    id: 'zaalouk',
    category: 'starters',
    categoryLabel: 'Moroccan Starters',
    name: 'Zaalouk',
    price: '70 MAD',
    tag: 'Vegan · Chef Classic',
    image: zaaloukImg,
    description:
      'Fire-roasted eggplant and vine tomatoes slowly mashed with confit garlic, toasted cumin, sweet paprika, and cold-pressed olive oil.',
  },
  {
    id: 'taktouka',
    category: 'starters',
    categoryLabel: 'Moroccan Starters',
    name: 'Taktouka',
    price: '68 MAD',
    tag: 'Vegan · Charred Peppers',
    image: taktoukaImg,
    description:
      'Smoky roasted green and red bell peppers stewed with sun-ripened tomatoes, garlic, and fragrant Moroccan herbs.',
  },
  {
    id: 'moroccan-briouates',
    category: 'starters',
    categoryLabel: 'Moroccan Starters',
    name: 'Moroccan Briouates',
    price: '95 MAD',
    tag: 'Crisp Warqa Pastry',
    image: briouatesImg,
    description:
      'Delicate hand-folded golden triangles filled with spiced tender meat, fresh herbs, and toasted almonds.',
  },

  // 2. Main Dishes
  {
    id: 'chicken-tagine-lemon',
    category: 'mains',
    categoryLabel: 'Main Dishes',
    name: 'Chicken Tagine with Preserved Lemon',
    price: '165 MAD',
    tag: 'House Signature',
    image: chickenTagineImg,
    description:
      'Free-range chicken slow-braised in clay with aged Marrakech preserved lemons, purple Meslalla olives, saffron, and ginger.',
  },
  {
    id: 'beef-tagine-prunes',
    category: 'mains',
    categoryLabel: 'Main Dishes',
    name: 'Beef Tagine with Prunes',
    price: '195 MAD',
    tag: 'Slow-Braised 6 Hours',
    image: beefPruneTagineImg,
    description:
      'Tender beef cuts glazed in Taliouine saffron reduction, honeyed caramelized prunes, roasted almonds, and toasted sesame seeds.',
  },
  {
    id: 'moroccan-couscous',
    category: 'mains',
    categoryLabel: 'Main Dishes',
    name: 'Moroccan Couscous',
    price: '185 MAD',
    tag: 'Royal Tradition',
    image: couscousImg,
    description:
      'Hand-rolled semolina steamed three times over seven seasonal garden vegetables, tender meat, chickpeas, and aromatic saffron broth.',
  },
  {
    id: 'pastilla',
    category: 'mains',
    categoryLabel: 'Main Dishes',
    name: 'Pastilla',
    price: '190 MAD',
    tag: 'Heritage Fes Recipe',
    image: pastillaImg,
    description:
      'Flaky golden warqa pastry pie layered with saffron-spiced poultry, orange-blossom almond praline, cinnamon, and powdered sugar.',
  },

  // 3. Desserts
  {
    id: 'moroccan-chebakia',
    category: 'desserts',
    categoryLabel: 'Desserts',
    name: 'Moroccan Chebakia',
    price: '60 MAD',
    tag: 'Honey & Sesame',
    image: chebakiaImg,
    description:
      'Hand-braided flower pastries scented with anise and orange blossom water, dipped in warm wildflower honey and sesame.',
  },
  {
    id: 'msemen-with-honey',
    category: 'desserts',
    categoryLabel: 'Desserts',
    name: 'Msemen with Honey',
    price: '55 MAD',
    tag: 'Warm & Flaky',
    image: msemenImg,
    description:
      'Artisanal layered Moroccan griddled pastry served warm with pure Atlas mountain honey, cultured butter, and toasted almonds.',
  },
  {
    id: 'moroccan-orange-salad',
    category: 'desserts',
    categoryLabel: 'Desserts',
    name: 'Moroccan Orange Salad',
    price: '65 MAD',
    tag: 'Light & Fragrant',
    image: orangeSaladImg,
    description:
      'Chilled sun-ripened Moroccan orange slices perfumed with fragrant cinnamon, orange blossom mist, fresh mint, and crushed pistachios.',
  },

  // 4. Drinks
  {
    id: 'moroccan-mint-tea',
    category: 'drinks',
    categoryLabel: 'Drinks',
    name: 'Moroccan Mint Tea',
    price: '45 MAD',
    tag: 'Ceremonial Pour',
    image: mintTeaImg,
    description:
      'Gunpowder green tea steeped tableside with fresh Moroccan nana mint leaves and served in ornate gold-rimmed glasses.',
  },
  {
    id: 'fresh-orange-juice',
    category: 'drinks',
    categoryLabel: 'Drinks',
    name: 'Fresh Orange Juice',
    price: '40 MAD',
    tag: 'Pressed to Order',
    image: orangeJuiceImg,
    description:
      '100% freshly squeezed sweet Moroccan oranges served chilled over ice with a bright sprig of garden mint.',
  },
  {
    id: 'avocado-smoothie',
    category: 'drinks',
    categoryLabel: 'Drinks',
    name: 'Avocado Smoothie',
    price: '65 MAD',
    tag: 'Velvety Classic',
    image: avocadoSmoothieImg,
    description:
      'Silky blended Moroccan avocado with chilled milk, natural Medjool date sweetness, and a roasted almond garnish.',
  },
];
