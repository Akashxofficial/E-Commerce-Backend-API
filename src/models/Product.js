
const mongoose = require('mongoose');


const productSchema = new mongoose.Schema({
name: { type: String, required: true, text: true },
description: { type: String, text: true },
price: { type: Number, required: true },
category: { type: String, index: true },
stock: { type: Number, default: 0 },
images: [String],
ratings: [
{
user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
rating: Number,
comment: String,
createdAt: Date,
},
],
createdAt: { type: Date, default: Date.now },
});


productSchema.index({ name: 'text', description: 'text' });


module.exports = mongoose.model('Product', productSchema);