/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Review {
  id: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  date: string;
  comment: string;
  verified: boolean;
  images?: string[];
}

export interface Product {
  id: string;
  name: string;
  category: 'seeds' | 'fertilizers' | 'machinery' | 'pesticides' | 'organic-produce';
  price: number;
  mrp: number; // For strikethrough price (discount)
  rating: number;
  reviewCount: number;
  image: string;
  gallery: string[];
  sku: string;
  description: string;
  dosageInstructions?: string; // Critical for Agri items
  shippingInfo: string;
  reviews: Review[];
  farmerName?: string; // Supporting farmer direct-from-farm context
  isOrganic?: boolean;

  // Premium heavy-duty industrial properties
  horsepower?: string;
  engineType?: string;
  automation?: string;
  warranty?: string;
  rpm?: string;
  npkRatio?: string;
  activeIngredients?: string;
  phLevel?: string;
  applicationMethod?: string;
  videoSrc?: string; // 9:16 aspect ratio vertical demo reel
  msdsUrl?: string; // SDS / PDF manual simulation
  safetyGear?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type ViewType = 
  | 'home' 
  | 'catalog' 
  | 'product-details' 
  | 'cart-checkout' 
  | 'about' 
  | 'contact'
  | 'auth'
  | 'orders'
  | 'success';

export type UserRole = 'farmer' | 'buyer';

export interface UserSession {
  isLoggedIn: boolean;
  fullName: string;
  email: string;
  mobileNumber: string;
  role: UserRole;
}

export interface ShippingAddress {
  fullName: string;
  phone: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  zipCode: string;
}

export type DeliveryMethod = 'standard' | 'express';

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  discount: number;
  total: number;
  address: ShippingAddress;
  deliveryMethod: DeliveryMethod;
  paymentMethod: 'card' | 'upi' | 'netbanking' | 'cod';
  status: 'ordered' | 'shipped' | 'delivered';
}

export interface FeedbackSubmission {
  name: string;
  email: string;
  subject: string;
  message: string;
}
