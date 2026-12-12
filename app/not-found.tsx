import Link from "next/link";

export default function NotFound() {
  return (
    <main>
      <h1>Product Not Found</h1>
      <p>Sorry, we couldn&apos;t find the product you&apos;re looking for.</p>
      <Link href="/">Back to Products</Link>
    </main>
  );
}
