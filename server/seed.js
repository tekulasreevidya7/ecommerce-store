// Run with: npm run seed
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const User = require("./models/User");
const Product = require("./models/Product");

dotenv.config();
connectDB();

const sampleProducts = [
  {
    name: "Wireless Bluetooth Headphones",
    description: "Premium over-ear wireless headphones with noise cancellation and 30-hour battery life.",
    price: 2999,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
    category: "Electronics",
    stock: 25,
  },
  {
    name: "Smart Fitness Watch",
    description: "Track your steps, heart rate, and sleep with this sleek smart watch.",
    price: 4999,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
    category: "Electronics",
    stock: 15,
  },
  {
    name: "Classic Cotton T-Shirt",
    description: "Soft, breathable, 100% cotton t-shirt available in multiple colors.",
    price: 599,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
    category: "Clothing",
    stock: 100,
  },
  {
    name: "Running Shoes",
    description: "Lightweight running shoes with cushioned soles for all-day comfort.",
    price: 3499,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
    category: "Footwear",
    stock: 40,
  },
  {
    name: "Stainless Steel Water Bottle",
    description: "Insulated water bottle that keeps drinks cold for 24 hours and hot for 12.",
    price: 799,
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500",
    category: "Accessories",
    stock: 60,
  },
  {
    name: "Backpack for Laptops",
    description: "Durable, water-resistant backpack with padded compartment for laptops up to 15.6 inches.",
    price: 1899,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500",
    category: "Accessories",
    stock: 35,
  },
];

const importData = async () => {
  try {
    // Clear existing data
    await Product.deleteMany();
    await User.deleteMany({ email: "admin@example.com" });

    // Create admin user
    const admin = await User.create({
      name: "Admin User",
      email: "admin@example.com",
      password: "admin123",
      role: "admin",
    });

    // Attach createdBy to sample products
    const productsWithAdmin = sampleProducts.map((p) => ({
      ...p,
      createdBy: admin._id,
    }));

    await Product.insertMany(productsWithAdmin);

    console.log("✅ Data Imported Successfully!");
    console.log("-----------------------------------");
    console.log("Admin Login Credentials:");
    console.log("Email: admin@example.com");
    console.log("Password: admin123");
    console.log("-----------------------------------");
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

importData();
