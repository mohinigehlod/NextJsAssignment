'use client';
import Link from 'next/link';
import './ProductCard.css';

export default function ProductCard({ p }) {
  return (
    <div className="product-card border rounded p-4">
      <h3 className="font-semibold">{p.name}</h3>
      <p className="text-sm">{p.description}</p>
      <p className="mt-2">₹{p.price}</p>
      <p className="text-xs mt-1">Inventory: {p.inventory}</p>
      <Link
        href={`/products/${p.slug}`}
        className="inline-block mt-3 bg-blue-600 text-white font-semibold rounded-lg shadow transition duration-200 hover:bg-blue-700 hover:shadow-lg text-center align-middle"
        style={{ height: '50px', width: '80px', lineHeight: '50px' }}
      >
        View
      </Link>
    </div>
  );
}
