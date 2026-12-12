"use client";

import { useState } from "react";
import type { Product } from "../types/product";
import ProductCard from "./ProductCard";
import { searchProducts } from "../services/productSearchService";

interface ProductListingProps {
  products: Product[];
}

export default function ProductListing({ products }: ProductListingProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = [
    "All",
    ...new Set(products.map((product) => product.category)),
  ];

  const materials = [
    "All",
    ...new Set(products.map((product) => product.specifications.material)),
  ];
  const [selectedMaterial, setSelectedMaterial] = useState("All");

  const [selectedSterile, setSelectedSterile] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 3;

  const clearAllFilters = () => {
    setSearchTerm("");
    setSelectedCategory("All");
    setSelectedMaterial("All");
    setSelectedSterile("All");
    setCurrentPage(1);
  };
  const searchResult = searchProducts(products, {
    searchTerm,
    category: selectedCategory,
    material: selectedMaterial,
    sterile: selectedSterile,
    page: currentPage,
    pageSize: productsPerPage,
  });

  const paginatedProducts = searchResult.products;
  const totalPages = searchResult.totalPages;

  return (
    <>
      <div className="filters">
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(event) => {
            setSearchTerm(event.target.value);
            setCurrentPage(1);
          }}
        />

        <select
          className="category-select"
          value={selectedCategory}
          onChange={(event) => {
            setSelectedCategory(event.target.value);
            setCurrentPage(1);
          }}
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category === "All" ? "All categories" : category}
            </option>
          ))}
        </select>

        <select
          className="category-select"
          value={selectedMaterial}
          onChange={(event) => {
            setSelectedMaterial(event.target.value);
            setCurrentPage(1);
          }}
        >
          {materials.map((material) => (
            <option key={material} value={material}>
              {material === "All" ? "All materials" : material}
            </option>
          ))}
        </select>

        <select
          className="category-select"
          value={selectedSterile}
          onChange={(event) => {
            setSelectedSterile(event.target.value);
            setCurrentPage(1);
          }}
        >
          <option value="All">Any sterility</option>
          <option value="Yes">Sterile</option>
          <option value="No">Non-Sterile</option>
        </select>

        <button
          type="button"
          onClick={clearAllFilters}
          className="clear-filters-button"
        >
          Clear All Filters
        </button>
      </div>
      <p>{searchResult.total} products found</p>

      <div className="product-grid">
        {searchResult.total > 0 ? (
          paginatedProducts.map((product) => (
            <ProductCard key={product.id} product={product} subsidiary="UK" />
          ))
        ) : (
          <p>No products found. Try a different search or filter.</p>
        )}
      </div>

      {totalPages > 1 && (
        <div className="pagination">
          <button
            onClick={() => setCurrentPage((page) => page - 1)}
            disabled={currentPage === 1}
          >
            Previous
          </button>

          {Array.from({ length: totalPages }, (_, index) => index + 1).map(
            (page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={currentPage === page ? "active" : ""}
              >
                {page}
              </button>
            ),
          )}

          <button
            onClick={() => setCurrentPage((page) => page + 1)}
            disabled={currentPage === totalPages}
          >
            Next
          </button>
        </div>
      )}
    </>
  );
}
