import type { Product } from "../types/product";

export interface ProductSearchParams {
  searchTerm?: string;
  category?: string;
  material?: string;
  sterile?: string;
  page: number;
  pageSize: number;
}

export interface ProductSearchResult {
  products: Product[];
  total: number;
  totalPages: number;
}

export function searchProducts(
  products: Product[],
  params: ProductSearchParams,
): ProductSearchResult {
  const filteredProducts = products.filter((product) => {
    const term = params.searchTerm?.toLowerCase().trim() ?? "";

    const matchesSearch =
      !term ||
      product.name.toLowerCase().includes(term) ||
      product.manufacturer.toLowerCase().includes(term) ||
      product.category.toLowerCase().includes(term) ||
      product.specifications.material.toLowerCase().includes(term) ||
      product.specifications.colour.toLowerCase().includes(term) ||
      product.variants.some((variant) =>
        variant.sku.toLowerCase().includes(term),
      );

    const matchesCategory =
      !params.category ||
      params.category === "All" ||
      product.category === params.category;

    const matchesMaterial =
      !params.material ||
      params.material === "All" ||
      product.specifications.material === params.material;

    const matchesSterile =
      !params.sterile ||
      params.sterile === "All" ||
      product.specifications.sterile === (params.sterile === "Yes");

    return (
      matchesSearch && matchesCategory && matchesMaterial && matchesSterile
    );
  });

  const total = filteredProducts.length;
  const totalPages = Math.ceil(total / params.pageSize);
  const startIndex = (params.page - 1) * params.pageSize;

  return {
    products: filteredProducts.slice(startIndex, startIndex + params.pageSize),
    total,
    totalPages,
  };
}
