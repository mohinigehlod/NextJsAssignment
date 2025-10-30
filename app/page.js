import ProductCard from '../components/ProductCard';

export const revalidate = 3600; // 1 hour cache

async function fetchProducts() {
  const base = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
  const res = await fetch(`${base}/api/products`, {
    cache: "no-store"
  });
  if (!res.ok) return [];
  return res.json();
}

export default async function Home() {
  const products = await fetchProducts();

  return (
    <div>
      <h2 className="text-xl mb-4">Products</h2>
      {products.length === 0 && <p>No products found!</p>}
      <div className="grid grid-cols-2 gap-4">
        {products.map((p) => (
          <ProductCard key={p.slug} p={p} />
        ))}
      </div>
    </div>
  );
}
