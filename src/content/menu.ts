// HUNA menu — transcribed from the official menu boards published on
// @hunamarrakech (Instagram story highlights "BRUNCH" and "DRINKS").
// Prices are in Moroccan dirhams (MAD). Update here and the whole site follows.

export type Dish = {
  name: string;
  description?: string;
  price: number;
};

export type Drink = {
  name: string;
  note?: string;
  hot?: number; // undefined = not served hot
  iced?: number; // undefined = not served iced
};

export const brunchSavory: Dish[] = [
  {
    name: 'Bagel bresaola',
    description: 'Lemon zest cream cheese, avocado, arugula, bresaola, choice of egg',
    price: 95,
  },
  {
    name: 'Avocado toast halloumi',
    description: 'Sourdough bread, guacamole, grilled halloumi, choice of egg. Served with a salad',
    price: 85,
  },
  {
    name: 'Pancakes bacon',
    description: '3 pancakes, 2 fried eggs, beef bacon, maple syrup',
    price: 75,
  },
  {
    name: 'Quinoa bowl crispy chicken',
    description: 'Quinoa, roasted carrots, crispy chickpeas, cucumber, mint, feta',
    price: 110,
  },
  {
    name: 'The Huna melt',
    description:
      'Toasted sourdough bread, pulled beef, melting comté cheese and homemade tomatoes, peppers and onions chakchouka',
    price: 105,
  },
];

export const brunchSweet: Dish[] = [
  { name: 'Seasonal fruit pancakes', price: 65 },
  { name: 'Cake of the day', price: 28 },
];

export const breakfastCombos: Dish[] = [
  {
    name: 'French breakfast',
    description: 'Toasted bread, butter, jam and eggs of your choice. Choice of hot drink included',
    price: 65,
  },
  {
    name: 'Moroccan breakfast',
    description:
      'Msemen, baghrir, harcha and eggs of your choice, served with amlou, olive oil and fresh cheese. Choice of hot drink and freshly squeezed orange juice included',
    price: 70,
  },
  {
    name: 'Huna toast',
    description:
      'Toasted sourdough bread topped with a slow-cooked tomato and roasted pepper compote, shakshuka-style, finished with a poached egg and feta. Served with a green salad and pickles',
    price: 65,
  },
  { name: 'Freshly squeezed orange juice add-on', price: 20 },
];

export const coffee: Drink[] = [
  { name: 'Espresso', hot: 20 },
  { name: 'Double espresso', hot: 26 },
  { name: 'Americano', hot: 24, iced: 26 },
  { name: 'Latte', hot: 30, iced: 34 },
  { name: 'Cortado', hot: 28 },
  { name: 'Flat white', hot: 33 },
  { name: 'Cappuccino', hot: 31 },
  { name: 'Chai latte', hot: 38, iced: 43 },
];

export const signatures: Drink[] = [
  { name: 'Matcha latte', hot: 41, iced: 45 },
  { name: 'Coco water matcha', iced: 65 },
  { name: 'Coco water dalgona', iced: 62 },
  { name: 'Peanut butter latte', hot: 40, iced: 44 },
  { name: 'Speculoos latte', hot: 40, iced: 44 },
  { name: 'Iced dalgona latte', note: 'whipped coffee mousse', iced: 40 },
  { name: 'Sesame latte', hot: 44, iced: 48 },
  { name: 'Ube latte', hot: 46, iced: 50 },
];

export const extras: Dish[] = [
  { name: 'Alternative milk', description: 'Oat, almond, coco', price: 7 },
  { name: 'Syrup', price: 6 },
  { name: 'Extra shot', price: 9 },
];

export const healthyJuice: Dish[] = [
  {
    name: 'Maya',
    description: 'Coco water / Lichee / Guava / Mango-Pineapple-Passion',
    price: 42,
  },
];
