import dbConnect from '../../../lib/db';
import Product from '../../../models/Product';

export default async function handler(req, res) {
  const { slug } = req.query;
  await dbConnect();

  if (req.method === 'GET') {
    const product = await Product.findOne({ slug }).lean();
    if (!product) return res.status(404).json({ message: 'Not found' });
    return res.status(200).json(product);
  }

  if (req.method === 'PUT') {
    const key = req.headers['x-admin-key'];
    if (!key || key !== process.env.ADMIN_KEY) return res.status(401).json({ message: 'Unauthorized' });
    try {
      const update = req.body;
      update.lastUpdated = new Date();
      const product = await Product.findOneAndUpdate({ slug }, update, { new: true });
      if (!product) return res.status(404).json({ message: 'Not found' });
      return res.status(200).json(product);
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  }

  res.setHeader('Allow', ['GET', 'PUT']);
  res.status(405).end(`Method ${req.method} Not Allowed`);
}
