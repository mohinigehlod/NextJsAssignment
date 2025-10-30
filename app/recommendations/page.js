import ProductCard from '../../components/ProductCard';
import './page.css';

export default async function Recommendations() {
  const base = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
  const res = await fetch(`${base}/api/products`, { cache: 'no-store' });
  const products = await res.json();
  const recs = products.slice(0, 4);

  return (
    <div className="recommendations-page">
      <h2 className="text-xl">Recommended for you</h2>
      <div className="product-grid">
        {recs.map(p => <ProductCard key={p.slug} p={p} />)}
      </div>
    </div>
  );
}
