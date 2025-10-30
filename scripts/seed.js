const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

// Import the Product model
const Product = require('../models/Product');

const MONGODB_URI = process.env.MONGODB_URI;
if (!MONGODB_URI) {
  console.error('Please set MONGODB_URI in environment');
  process.exit(1);
}

async function main() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    const raw = fs.readFileSync(path.join(__dirname, '..', 'data', 'products.json'));
    const products = JSON.parse(raw);
    
    await Product.deleteMany({});
    console.log('Deleted existing products');
    
    await Product.insertMany(products);
    console.log('Seeded products successfully');
    
    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

main();
