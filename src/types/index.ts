export type Category = 'Ethnic Set' | 'Kurta Set' | 'Co-ord Set' | 'Dresses' | 'Kurta';

export interface ProductColor {
  name: string;
  hex: string;
  image: string;
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Product {
  id: string;
  name: string;
  category: Category;
  price: number;
  mrp: number;
  description: string;
  sizes: string[];
  colors: ProductColor[];
  fabric: string;
  printType: string;
  collarType: string;
  createdAt: string;
  reviews: Review[];
  featured?: boolean;
}

export interface Coupon {
  id: string;
  code: string;
  discount: number;
  type: 'percentage' | 'fixed';
  expiryDate: string;
  minAmount: number;
  category?: Category | 'All';
  targetUserId?: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  profilePic?: string;
  address?: string;
  mobile?: string;
  age?: string;
  gender?: string;
  role: 'admin' | 'user';
  wishlist: string[];
}

export interface SiteSettings {
  logo: string;
  favicon: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  headingFont: string;
  bodyFont: string;
  headingColor: string;
  bodyColor: string;
  heroImages: string[];
}

export interface OrderItem {
  productId: string;
  productName: string;
  color: string;
  size: string;
  quantity: number;
  price: number;
  image: string;
}

export interface Order {
  id: string;
  customerId: string;
  customerDetails: {
    name: string;
    mobile: string;
    address: string;
    email: string;
  };
  items: OrderItem[];
  total: number;
  status: 'Pending' | 'Shipped' | 'Delivered' | 'Returned';
  paymentMethod: string;
  paymentStatus: 'Paid' | 'Unpaid';
  date: string;
  type: 'Regular' | 'RTO' | 'RVP';
}

export interface CartItem extends OrderItem {
  id: string;
}
