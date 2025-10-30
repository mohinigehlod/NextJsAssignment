import dbConnect from '../../../lib/db';
import Product from '../../../models/Product';
import fs from 'fs';
import path from 'path';

export default async function handler(req, res) {
  await dbConnect();
  if (req.method === 'GET') {
    const products = await Product.find({}).lean();
    if (products.length === 0) {
      const raw = fs.readFileSync(path.join(process.cwd(), 'data', 'products.json'));
      return res.status(200).json(JSON.parse(raw));
    }
    return res.status(200).json(products);
  }

  if (req.method === 'POST') {
    const key = req.headers['x-admin-key'];
    if (!key || key !== process.env.ADMIN_KEY) return res.status(401).json({ message: 'Unauthorized' });
    try {
      const body = req.body;
      const product = await Product.create(body);
      return res.status(201).json(product);
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  }

  res.setHeader('Allow', ['GET', 'POST']);
  res.status(405).end(`Method ${req.method} Not Allowed`);
}
