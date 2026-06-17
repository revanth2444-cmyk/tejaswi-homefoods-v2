export interface ProductCategory {
  id: string;
  title: string;
  description: string;
  image: string;
  items: string[];
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  text: string;
  location?: string;
}

export interface Feature {
  id: string;
  icon: string;
  title: string;
  description: string;
}
