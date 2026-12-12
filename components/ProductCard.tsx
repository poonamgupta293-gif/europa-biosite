import type { Product } from "../types/product";
import { getVariantCommerce } from "../services/commerceService";
import Link from "next/link";
import Image from "next/image";

interface ProductCardProps {
  product: Product;
  subsidiary: string;
}

export default function ProductCard({ product, subsidiary }: ProductCardProps) {
  const firstVariant = product.variants[0];
  const commerce = getVariantCommerce(firstVariant.id, subsidiary);

  return (
    <div className="product-card">
      <div className="product-image-container">
        <Image
          src={product.image}
          alt={product.name}
          width={400}
          height={300}
          className="product-image"
        />
      </div>
      <h2>{product.name}</h2>
      <p className="product-description">{product.description}</p>

      <p>Manufacturer: {product.manufacturer}</p>
      <p className="category">Category: {product.category}</p>

      <h3 className="available-variants">Available variants</h3>

      {product.variants.map((variant) => (
        <p key={variant.id} className="variant">
          {variant.size} - Pack of {variant.packSize}
        </p>
      ))}

      {commerce ? (
        <>
          <p className="price">
            Price: {commerce.currency} {commerce.price}
          </p>
          <p className="availability">Availability: {commerce.availability}</p>
        </>
      ) : (
        <p className="price">Price and availability currently unavailable</p>
      )}
      <Link href={`/products/${product.id}`} className="view-details-link">
        View Product details
      </Link>
    </div>
  );
}
