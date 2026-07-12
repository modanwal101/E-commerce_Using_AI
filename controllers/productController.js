const Product = require('../models/Product');

const sampleProducts = [
  {
    name: 'Aurora Headphones',
    slug: 'aurora-headphones',
    description: 'Immersive sound with smart noise cancellation for work and travel.',
    category: 'Audio',
    brand: 'Auralis',
    price: 149,
    discount: 10,
    images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80'],
    stock: 12,
    sku: 'AUR-001',
    sizes: ['S', 'M', 'L'],
    colors: ['Black', 'Silver'],
    featured: true,
    bestseller: true,
    ratings: 4.8,
    reviews: 128,
    inStock: true,
  },
  {
    name: 'Nimbus Smartwatch',
    slug: 'nimbus-smartwatch',
    description: 'Track your fitness, sleep, and notifications in style.',
    category: 'Wearables',
    brand: 'Nexa',
    price: 199,
    discount: 15,
    images: ['https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=900&q=80'],
    stock: 9,
    sku: 'NIM-002',
    sizes: ['M', 'L'],
    colors: ['Graphite', 'Rose'],
    featured: false,
    bestseller: true,
    ratings: 4.7,
    reviews: 84,
    inStock: true,
  },
  {
    name: 'Luma Laptop Stand',
    slug: 'luma-laptop-stand',
    description: 'Ergonomic aluminum stand for a more comfortable desk setup.',
    category: 'Accessories',
    brand: 'Luma',
    price: 79,
    discount: 5,
    images: ['https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=80'],
    stock: 18,
    sku: 'LUM-003',
    sizes: ['One Size'],
    colors: ['Silver'],
    featured: true,
    bestseller: false,
    ratings: 4.6,
    reviews: 55,
    inStock: true,
  },
  {
    name: 'Terra Backpack',
    slug: 'terra-backpack',
    description: 'Weather-resistant carryall built for daily commuting and weekend trips.',
    category: 'Travel',
    brand: 'Terra',
    price: 89,
    discount: 12,
    images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80'],
    stock: 7,
    sku: 'TER-004',
    sizes: ['S', 'M', 'L'],
    colors: ['Olive', 'Black'],
    featured: false,
    bestseller: true,
    ratings: 4.9,
    reviews: 142,
    inStock: true,
  },
];

const ensureProductsSeeded = async () => {
  const count = await Product.estimatedDocumentCount();
  if (count === 0) {
    await Product.insertMany(sampleProducts);
  }
};

const getProducts = async (req, res) => {
  try {
    await ensureProductsSeeded();
    const search = req.query.search?.trim();
    const category = req.query.category?.trim();
    const minPrice = Number(req.query.minPrice) || 0;
    const maxPrice = Number(req.query.maxPrice) || 0;
    const sort = req.query.sort || 'createdAt';
    const page = Number(req.query.page) || 1;
    const limit = Math.min(Number(req.query.limit) || 9, 50);

    const query = {};

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { category: { $regex: search, $options: 'i' } },
        { brand: { $regex: search, $options: 'i' } },
      ];
    }

    if (category && category !== 'All') {
      query.category = category;
    }

    if (minPrice > 0 || maxPrice > 0) {
      query.price = {};
      if (minPrice > 0) query.price.$gte = minPrice;
      if (maxPrice > 0) query.price.$lte = maxPrice;
    }

    const sortField = {
      priceAsc: { price: 1 },
      priceDesc: { price: -1 },
      newest: { createdAt: -1 },
      popular: { bestseller: -1 },
    }[sort] || { createdAt: -1 };

    const count = await Product.countDocuments(query);
    const products = await Product.find(query)
      .sort(sortField)
      .skip((page - 1) * limit)
      .limit(limit)
      .lean();

    if (products.length) {
      return res.json({ products, pagination: { page, limit, total: count } });
    }

    if (search || category || minPrice > 0 || maxPrice > 0) {
      return res.json({ products: [], pagination: { page, limit, total: count } });
    }

    await Product.insertMany(sampleProducts);
    const defaultProducts = await Product.find().limit(limit).lean();
    const defaultCount = await Product.countDocuments();
    return res.json({ products: defaultProducts, pagination: { page, limit, total: defaultCount } });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getProductBySlug = async (req, res) => {
  try {
    const product = await Product.findOne({ slug: req.params.slug }).lean();
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createProduct = async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getSearchSuggestions = async (req, res) => {
  try {
    await ensureProductsSeeded();
    const query = req.query.query?.trim();

    const trendingProducts = await Product.find({ bestseller: true })
      .sort({ ratings: -1, reviews: -1 })
      .limit(6)
      .lean();

    const trending = trendingProducts.map((product) => product.name);

    if (!query) {
      return res.json({ suggestions: [], trending });
    }

    const suggestionProducts = await Product.find({
      $or: [
        { name: { $regex: query, $options: 'i' } },
        { description: { $regex: query, $options: 'i' } },
        { category: { $regex: query, $options: 'i' } },
        { brand: { $regex: query, $options: 'i' } },
      ],
    })
      .sort({ bestseller: -1, ratings: -1 })
      .limit(8)
      .lean();

    const suggestions = Array.from(new Set(suggestionProducts.map((product) => product.name)));
    return res.json({ suggestions, trending });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getProducts, getProductBySlug, createProduct, getSearchSuggestions };
