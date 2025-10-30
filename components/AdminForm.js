'use client';
import { useState } from 'react';
import './AdminForm.css';

export default function AdminForm({ onSaved, initial = {} }) {
  const [form, setForm] = useState({
    name: initial.name || '',
    slug: initial.slug || '',
    description: initial.description || '',
    price: initial.price || 0,
    category: initial.category || '',
    inventory: initial.inventory || 0,
  });
  const [msg, setMsg] = useState('');

  async function submit(e) {
    e.preventDefault();
    const base = process.env.NEXT_PUBLIC_BASE_URL || '';
    const res = await fetch(`${base}/api/products`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-admin-key': process.env.NEXT_PUBLIC_ADMIN_KEY || 'admin123' },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    if (res.ok) {
      setMsg('Saved');
      onSaved && onSaved(data);
    } else setMsg(data.message || 'Error');
  }

  return (
    <form onSubmit={submit} className="space-y-3 max-w-md admin-form">
      <input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Name" className="w-full p-2 border" />
      <input value={form.slug} onChange={e=>setForm({...form,slug:e.target.value})} placeholder="Slug" className="w-full p-2 border" />
      <textarea value={form.description} onChange={e=>setForm({...form,description:e.target.value})} placeholder="Description" className="w-full p-2 border" />
      <input type="number" value={form.price} onChange={e=>setForm({...form,price:parseFloat(e.target.value)})} placeholder="Price" className="w-full p-2 border" />
      <input value={form.category} onChange={e=>setForm({...form,category:e.target.value})} placeholder="Category" className="w-full p-2 border" />
      <input type="number" value={form.inventory} onChange={e=>setForm({...form,inventory:parseInt(e.target.value)})} placeholder="Inventory" className="w-full p-2 border" />
      <button className="px-4 py-2 bg-blue-600 text-white rounded">Save</button>
      {msg && <p>{msg}</p>}
    </form>
  );
}
