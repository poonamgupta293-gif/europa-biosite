import { getProducts } from "../services/productService";
import ProductListing from "../components/ProductListing";

export default function Home() {
  const products = getProducts();

  return (
    <main>
      <h1>Europa Biosite</h1>
      <p>Browse our product catalogue</p>

      <ProductListing products={products} />
    </main>
  );
}