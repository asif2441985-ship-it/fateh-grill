export type FoodCategory = "grills" | "burgers" | "sides" | "drinks" | "desserts";

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  description: string;
  category: FoodCategory;
  spicyLevel: number; // 0 to 5
  image: string;
  tags: string[];
  rewardsPointsCost?: number; // Loyalty points needed to claim for free
  customizable: boolean;
  calories: number;
}

export interface CustomizationOptions {
  spicyLevel: number; // custom spice 0-5 chosen by user
  extraCheese: boolean; // +$1.50
  extraSauces: string[]; // e.g. "Garlic Toum", "Fateh Fire Glaze", "Mint Raita"
  specialNotes: string;
}

export interface CartItem {
  id: string; // unique hash of item id + customization choices to differentiate identical items with different options
  menuItem: MenuItem;
  quantity: number;
  customization: CustomizationOptions;
  finalItemPrice: number; // price including customization additions
  isFreeReward?: boolean; // claimed using loyalty points
}

export type OrderStatus = "queued" | "prepped" | "grilling" | "sizzling" | "dispatched" | "delivered";

export interface Order {
  id: string;
  timestamp: number;
  items: CartItem[];
  total: number;
  pointsEarned: number;
  pointsSpent: number;
  status: OrderStatus;
  statusMessage: string;
  deliveryAddress: {
    name: string;
    phone: string;
    street: string;
    suite?: string;
  };
}

export interface Review {
  id: string;
  name: string;
  rating: number; // 1-5
  comment: string;
  itemOrdered?: string;
  date: string;
}

export interface Customer {
  name: string;
  loyaltyPoints: number;
  savedAddress: {
    name: string;
    phone: string;
    street: string;
    suite?: string;
  };
}
