import React from 'react';
import './page.css';
import ProductCard from '../../../components/ProductCard';

export async function generateStaticParams() {
  const base = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
  const res = await fetch(`${base}/api/products`, { cache: 'force-cache' });
  const products = await res.json();
  return products.map(p => ({ slug: p.slug }));
}

export default async function ProductPage({ params }) {
  const { slug } = params;
  const base = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
  const res = await fetch(`${base}/api/products/${slug}`, { next: { revalidate: 60 } });
  if (!res.ok) return <div>Not found</div>;
  const product = await res.json();

  return (
    <div className="product-page">
      <h2 className="text-2xl">{product.name}</h2>
      <p>{product.description}</p>
      <p className="mt-2">Price: ₹{product.price}</p>
      <p>Inventory: {product.inventory}</p>
    </div>
  );
}
