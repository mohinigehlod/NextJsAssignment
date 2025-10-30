'use client';
import { useState, useEffect } from 'react';
import AdminForm from '../../components/AdminForm';
import './page.css';

export default function AdminPage() {
  const [products, setProducts] = useState([]);

  async function load() {
    const base = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3001";
    const res = await fetch(`${base}/api/products`);
    const data = await res.json();
    setProducts(data);
  }
  useEffect(()=>{ load() }, []);

  return (
    <div className="admin-page">
      <h2 className="text-xl">Admin Panel</h2>
      <p className="mb-4">Use the form to add product (protected by admin key header on server).</p>
      <AdminForm onSaved={(p)=>setProducts(prev=>[p, ...prev])} />

      <h3 className="mt-6">Existing Products</h3>
      <ul className="space-y-2 mt-2">
        {products.map(prod => (
          <li key={prod.slug} className="border p-2 flex justify-between">
            <div>
              <strong>{prod.name}</strong>
              <div className="text-sm">Inventory: {prod.inventory}</div>
            </div>
            <div>
              <button className="px-2 py-1 border" onClick={async ()=>{
                const base = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3001";
                const upd = { inventory: prod.inventory - 1 };
                await fetch(`${base}/api/products/${prod.slug}`, { method: 'PUT', headers: { 'Content-Type': 'application/json', 'x-admin-key': process.env.NEXT_PUBLIC_ADMIN_KEY || 'admin123' }, body: JSON.stringify(upd) });
                load();
              }}>Sell 1</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
