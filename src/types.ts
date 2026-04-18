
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
  description: string;
  mrp: number;
  sellingPrice: number;
  category: 'Ethnic Set' | 'Kurta Set' | 'Co-ord Set' | 'Dresses' | 'Kurta';
  typeOfProduct: string;
  neckType: string;
  length: string;
  colors: {
    name: string;
    hex: string;
    images: string[];
  }[];
  videoUrl?: string; // Product video URL
  sizes: string[];
  fabric: string;
  printType: string;
  collarType: string;
  createdAt: string;
  reviews: Review[];
}

export interface Order {
  id: string;
  customerId: string;
  customerName: string;
  mobile: string;
  address: string;
  items: {
    productId: string;
    productName: string;
    color: string;
    size: string;
    quantity: number;
    price: number;
  }[];
  totalAmount: number;
  status: 'Pending' | 'Shipped' | 'Delivered' | 'Returned' | 'RTO' | 'RVP';
  paymentMode: 'Stripe' | 'COD' | 'UPI';
  date: string;
  returnRequest?: {
    reason: 'Torn' | 'Wrong Size' | 'Wrong Print' | 'Damage' | 'Stains';
    unboxingVideo: string;
    productImages: string[];
    packagingImages: string[];
    status: 'Pending' | 'Approved' | 'Rejected';
    comment?: string;
  };
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  profilePic?: string;
  mobile: string;
  address: string;
  age?: number;
  gender?: string;
  wishlist: string[]; // product IDs
}

export interface Coupon {
  code: string;
  discount: number;
  type: 'Percentage' | 'Fixed';
  minAmount: number;
  category?: string;
  expiryDate: string;
}

export interface ThemeSettings {
  primaryColor: string;
  accentColor: string;
  backgroundColor: string;
  headingFont: string;
  bodyFont: string;
  logo: string; // This can be text or URL, but I'll add a specific logoImageUrl for clarity
  logoImageUrl?: string; 
  favicon: string;
  brandName: string;
}
