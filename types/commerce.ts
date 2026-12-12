export interface ProductCommerce {
  variantId: string;
  subsidiary: string;
  price: number;
  currency: string;
  availability: "IN_STOCK" | "OUT_OF_STOCK";
}
