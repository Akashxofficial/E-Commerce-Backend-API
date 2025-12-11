require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../src/models/User');
const Product = require('../src/models/Product');


const seed = async () => {
await mongoose.connect(process.env.MONGO_URI);
await User.deleteMany();
await Product.deleteMany();


const admin = await User.create({ name: 'Admin', email: 'admin@local', password: 'password', role: 'admin' });
const user = await User.create({ name: 'Customer', email: 'cust@local', password: 'password', role: 'customer' });


await Product.create([
{ name: 'Sample 1', description: 'Sample product', price: 100, category: 'cat', stock: 10 },
{ name: 'Sample 2', description: 'Sample product 2', price: 200, category: 'cat', stock: 5 },
]);


console.log('Seeded admin:', admin.email);
process.exit(0);
};


seed().catch((e) => { console.error(e); process.exit(1); });