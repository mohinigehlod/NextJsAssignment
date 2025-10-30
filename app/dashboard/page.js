import './page.css';
export const dynamic = 'force-dynamic';

import dbConnect from '../../lib/db';
import Product from '../../models/Product';

export default async function DashboardPage() {
  await dbConnect();
  const products = await Product.find({}).lean();
  const lowStock = products.filter(p => p.inventory < 5).length;

  return (
    <div className="dashboard-page">
      <h2 className="text-xl">Inventory Dashboard</h2>
      <p>Total products: {products.length}</p>
      <p>Low stock (inventory {"<"} 5): {lowStock}</p>
      <ul className="mt-4 space-y-2">
        {products.map(p => (
          <li key={p._id} className="border p-2 rounded">
            <strong>{p.name}</strong> — {p.inventory} in stock
          </li>
        ))}
      </ul>
    </div>
  );
}
