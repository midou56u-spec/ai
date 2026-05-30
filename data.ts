export interface Tool {
  id: string;
  name: string;
  category: string;
  logo: string;
  image: string;
  shortDescription: string;
  description: string;
  websiteUrl: string;
  pricing: 'Free' | 'Freemium' | 'Paid';
  rating: number;
  featured?: boolean;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  toolCount: number;
}
