export type Category = {
  id: string;
  name: string;
  description: string;
  icon: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  categoryId: string;
  tagline: string;
  description: string;
  features: string[];
  imageUrl: string;
  badge?: string;
};
