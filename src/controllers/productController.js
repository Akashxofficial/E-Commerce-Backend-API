const { validationResult } = require("express-validator");
const Product = require("../models/Product");

// Create product (Admin)
exports.createProduct = async (req, res, next) => {
try {
const data = req.body;
if (req.files && req.files.length) {
data.images = req.files.map((f) => f.path); // cloudinary returns path/url
}
const product = await Product.create(data);
res.status(201).json(product);
} catch (err) {
next(err);
}
};

// Get all products (pagination + filter + sort + search)
exports.getProducts = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const { category, minPrice, maxPrice, sort, q } = req.query;

    const filter = {};

    if (category) filter.category = category;

    if (minPrice || maxPrice) filter.price = {};
    if (minPrice) filter.price.$gte = Number(minPrice);
    if (maxPrice) filter.price.$lte = Number(maxPrice);

    if (q) filter.$text = { $search: q };

    let sortObj = { createdAt: -1 };

    if (sort === "price_asc") sortObj = { price: 1 };
    if (sort === "price_desc") sortObj = { price: -1 };
    if (sort === "date_asc") sortObj = { createdAt: 1 };

    const total = await Product.countDocuments(filter);

    const products = await Product.find(filter)
      .sort(sortObj)
      .skip(skip)
      .limit(limit);

    res.json({
      total,
      page,
      pages: Math.ceil(total / limit),
      products,
    });
  } catch (err) {
    next(err);
  }
};

// Get single product
exports.getProductById = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product)
      return res.status(404).json({ message: "Product not found" });

    res.json(product);
  } catch (err) {
    next(err);
  }
};

// Update product (Admin)
exports.updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!product)
      return res.status(404).json({ message: "Product not found" });

    res.json(product);
  } catch (err) {
    next(err);
  }
};

// Delete product (Admin)
exports.deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product)
      return res.status(404).json({ message: "Product not found" });

    res.json({ message: "Product deleted" });
  } catch (err) {
    next(err);
  }
};

// Add review
exports.addReview = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json({ errors: errors.array() });

    const product = await Product.findById(req.params.id);
    if (!product)
      return res.status(404).json({ message: "Product not found" });

    const { rating, comment } = req.body;

    const existing = product.ratings.find(
      (r) => r.user.toString() === req.user._id.toString()
    );

    if (existing) {
      existing.rating = rating;
      existing.comment = comment;
      existing.createdAt = new Date();
    } else {
      product.ratings.push({
        user: req.user._id,
        rating,
        comment,
        createdAt: new Date(),
      });
    }

    await product.save();

    res.json({ message: "Review added or updated" });
  } catch (err) {
    next(err);
  }
};
