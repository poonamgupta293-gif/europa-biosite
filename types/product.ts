export interface ProductVariant {
  id: string;
  sku: string;
  size: string;
  packSize: number;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  manufacturer: string;
  category: string;
  image: string;
  specifications: {
    material: string;
    colour: string;
    sterile: boolean;
  };
  variants: ProductVariant[];
}
