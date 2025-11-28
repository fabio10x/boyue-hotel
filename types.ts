export interface HotelDetails {
  name: string;
  rating: number;
  reviewCount: number;
  type: string;
  address: string;
  phone: string;
  priceStart: number;
  description: string;
  neighborhood: string;
}

export interface NavLink {
  path: string;
  label: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}