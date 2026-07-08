export interface Dish {
  id: string;
  name: string;
  description: string;
  price: number;
  rating: number;
  category: 'thali' | 'south-indian' | 'punjabi' | 'chinese' | 'fast-food';
  image: string;
  isPopular: boolean;
  isTodaySpecial: boolean;
  isSpicy: 'low' | 'medium' | 'high';
  isGlutenFree: boolean;
  tags: string[];
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
  avatar: string;
  segment: 'Family' | 'Student' | 'Tourist' | 'Corporate';
  verified: boolean;
}

export interface Reservation {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  tableType: 'Family Round Table' | 'Student Lounge Table' | 'Corporate Meeting Booth' | 'Premium Couple Spot';
  specialRequests?: string;
  status: 'Confirmed' | 'Pending';
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  date: string;
}
