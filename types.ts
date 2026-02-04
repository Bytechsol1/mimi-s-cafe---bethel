export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  category: MenuCategory;
  image: string;
}

export enum MenuCategory {
  BREAKFAST = 'Breakfast',
  LUNCH_DINNER = 'Lunch & Dinner',
  DESSERT = 'Dessert',
  DRINKS = 'Drinks'
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  text: string;
  date: string;
}

export interface BusinessInfo {
  name: string;
  phone: string;
  address: string;
  cityStateZip: string;
  description: string;
  hours: string[];
}