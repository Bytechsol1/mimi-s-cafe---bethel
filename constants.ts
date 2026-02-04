import { BusinessInfo, MenuCategory, MenuItem, Review } from './types';

export const BUSINESS_INFO: BusinessInfo = {
  name: "Mimi's Cafe",
  phone: "(907) 543-4444",
  address: "120 Chief Eddy Hoffman Hwy",
  cityStateZip: "Bethel, AK 99559",
  description: "For more than 30 years, Mimi's Cafe has been functioning as a French-inspired casual dining restaurant. We serve breakfast, lunch, and dinner, offering favorites such as soups, sandwiches, burgers, pasta, and our famous desserts.",
  hours: [
    "Mon-Fri: 7:00 AM - 9:00 PM",
    "Sat-Sun: 8:00 AM - 10:00 PM"
  ]
};

export const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'French Onion Soup',
    description: 'Traditional French onion soup topped with melted Gruyère cheese and croutons.',
    price: '$8.99',
    category: MenuCategory.LUNCH_DINNER,
    image: 'https://picsum.photos/400/300?random=1'
  },
  {
    id: '2',
    name: 'Quiche Lorraine',
    description: 'Bacon, aged swiss cheese and green onions baked in a buttery pastry crust.',
    price: '$12.99',
    category: MenuCategory.BREAKFAST,
    image: 'https://picsum.photos/400/300?random=2'
  },
  {
    id: '3',
    name: 'Croque Monsieur',
    description: 'Hot ham and cheese grilled sandwich with bechamel sauce.',
    price: '$13.50',
    category: MenuCategory.LUNCH_DINNER,
    image: 'https://picsum.photos/400/300?random=3'
  },
  {
    id: '4',
    name: 'Bistro Burger',
    description: 'Juicy beef patty with caramelized onions, brie, and arugula on a brioche bun.',
    price: '$15.99',
    category: MenuCategory.LUNCH_DINNER,
    image: 'https://picsum.photos/400/300?random=4'
  },
  {
    id: '5',
    name: 'Chicken Alfredo Pasta',
    description: 'Creamy alfredo sauce tossed with fettuccine and grilled chicken breast.',
    price: '$16.99',
    category: MenuCategory.LUNCH_DINNER,
    image: 'https://picsum.photos/400/300?random=5'
  },
  {
    id: '6',
    name: 'Classic Crème Brûlée',
    description: 'Rich custard topped with a contrasting layer of hard caramel.',
    price: '$7.99',
    category: MenuCategory.DESSERT,
    image: 'https://picsum.photos/400/300?random=6'
  },
  {
    id: '7',
    name: 'Berry Crêpes',
    description: 'Sweet crêpes filled with fresh berries and sweet cream.',
    price: '$11.50',
    category: MenuCategory.BREAKFAST,
    image: 'https://picsum.photos/400/300?random=7'
  },
  {
    id: '8',
    name: 'House Wine (Red/White)',
    description: 'Ask your server for our current selection of French wines.',
    price: '$9.00 / glass',
    category: MenuCategory.DRINKS,
    image: 'https://picsum.photos/400/300?random=8'
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    author: "Sarah Jenkins",
    rating: 5,
    text: "A hidden gem in Bethel! The French Onion Soup is to die for. Felt like I was back in Paris.",
    date: "Oct 12, 2023"
  },
  {
    id: 'r2',
    author: "Mike Ross",
    rating: 4,
    text: "Great atmosphere and friendly service. The burger was a bit messy but delicious.",
    date: "Sep 28, 2023"
  },
  {
    id: 'r3',
    author: "Emily Clark",
    rating: 5,
    text: "Best brunch spot in town. You have to try the Quiche!",
    date: "Nov 05, 2023"
  }
];