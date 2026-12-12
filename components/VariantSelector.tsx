"use client";

import { useState } from "react";
import type { Product } from "../types/product";
import { getVariantCommerce } from "../services/commerceService";

interface VariantSelectorProps {
  product: Product;
  subsidiary: string;
}

export default function VariantSelector({
  product,
  subsidiary,
}: VariantSelectorProps) {
  const [selectedVariantId, setSelectedVariantId] = useState(product.variants[0].id);
  const [selectedSubsidiary, setSelectedSubsidiary] = useState(subsidiary);

  const selectedVariant = product.variants.find(
    (variant) => variant.id === selectedVariantId,
  );

  const commerce = getVariantCommerce(selectedVariantId, selectedSubsidiary);

  if (!selectedVariant) {
    return <p>Variant not found</p>;
  }

  return (
    <div>
      <h2>Select subsidiary</h2>
      <select
        value={selectedSubsidiary}
        onChange={(event) => setSelectedSubsidiary(event.target.value)}
      >
        <option value="UK">United Kingdom</option>
        <option value="Germany">Germany</option>
      </select>
      <h2>Select size</h2>

      <select
        value={selectedVariantId}
        onChange={(event) => setSelectedVariantId(event.target.value)}
      >
        {product.variants.map((variant) => (
          <option key={variant.id} value={variant.id}>
            {variant.size}
          </option>
        ))}
      </select>

      <h3>Selected variant details</h3>
      <p>SKU: {selectedVariant.sku}</p>
      <p>Pack size: {selectedVariant.packSize}</p>

      {commerce ? (
        <>
          <p>
            Price: {commerce.currency} {commerce.price}
          </p>
          <p>Availability: {commerce.availability}</p>
        </>
      ) : (
        <p>Price and availability unavailable</p>
      )}
    </div>
  );
}
