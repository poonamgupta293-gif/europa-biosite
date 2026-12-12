import type { Metadata } from "next";
import { Suspense } from "react";
import { getProductById } from "../../../services/productService";
import { notFound } from "next/navigation";
import VariantSelector from "../../../components/VariantSelector";
import Image from "next/image";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    return {
      title: "Product Not Found | Europa Biosite",
    };
  }

  return {
    title: `${product.name} | Europa Biosite`,
    description: product.description,
    alternates: {
      canonical: `https://www.europabiosite.com/products/${product.id}`,
    },
  };
}

export default function ProductPage({ params }: ProductPageProps) {
  return (
    <main>
      <Suspense fallback={<p>Loading product...</p>}>
        <ProductPageContent params={params} />
      </Suspense>
    </main>
  );
}

async function ProductPageContent({ params }: ProductPageProps) {
  const { id } = await params;
  return <ProductDetails id={id} />;
}

function ProductDetails({ id }: { id: string }) {
  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  return (
    <div className="pdp-layout">
      <section className="pdp-information">
        <div className="pdp-image-container">
          <Image
            src={product.image}
            alt={product.name}
            width={400}
            height={300}
            className="pdp-image"
          />
        </div>

        <h1>{product.name}</h1>

        <p className="pdp-manufacturer">
          Manufacturer: <strong>{product.manufacturer}</strong>
        </p>

        <p className="pdp-description">{product.description}</p>

        <div className="specifications">
          <h2>Product specifications</h2>

          <div className="specification-row">
            <span>Material</span>
            <strong>{product.specifications.material}</strong>
          </div>

          <div className="specification-row">
            <span>Colour</span>
            <strong>{product.specifications.colour}</strong>
          </div>

          <div className="specification-row">
            <span>Sterility</span>
            <strong>
              {product.specifications.sterile ? "Sterile" : "Non-sterile"}
            </strong>
          </div>
        </div>
      </section>

      <aside className="pdp-purchase-card">
        <h2>Purchase this product</h2>
        <p>Select your subsidiary and required variant.</p>

        <VariantSelector product={product} subsidiary="UK" />
      </aside>
    </div>
  );
}
