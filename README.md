# Shopfront — Full Stack E-Commerce Store

A complete MERN-stack e-commerce application: React (Vite + Tailwind CSS) on the
frontend, Node.js/Express + MongoDB Atlas on the backend, with JWT authentication,
shopping cart, order placement, and an admin product dashboard.

---

## Tech Stack

**Frontend:** React 18 (Vite), Tailwind CSS v4, Axios, React Router DOM
**Backend:** Node.js, Express.js, MongoDB Atlas, Mongoose, JWT, bcryptjs, dotenv, cors

---

## Project Structure

```
ecommerce-store/
│
├── client/                      # React + Vite frontend
│   ├── src/
│   │   ├── components/          # Navbar, Footer, ProductCard, Loader, route guards
│   │   ├── pages/                # Home, Login, Register, ProductDetails, Cart, Orders, Admin
│   │   ├── context/              # AuthContext, CartContext
│   │   ├── services/             # api.js, authService, productService, cartService, orderService
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── tailwind.config.js  (theme tokens are defined via CSS @theme in index.css for Tailwind v4)
│   ├── postcss.config.js
│   ├── vite.config.js            # includes /api proxy to backend on port 5000
│   ├── .env.example
│   └── package.json
│
├── server/                      # Node.js + Express backend
│   ├── config/db.js              # MongoDB Atlas connection
│   ├── controllers/              # authController, productController, cartController, orderController
│   ├── models/                   # User, Product, Order
│   ├── routes/                   # authRoutes, productRoutes, cartRoutes, orderRoutes
│   ├── middleware/                # authMiddleware (JWT + admin), errorMiddleware
│   ├── seed.js                    # seeds an admin user + sample products
│   ├── server.js                  # app entry point
│   ├── .env.example
│   └── package.json
│
└── README.md
```

---

## Features

1. User Registration
2. User Login (JWT-based)
3. JWT Authentication & protected routes
4. Home page listing all products (search + category filter)
5. Product Details page
6. Shopping Cart (stored per-user in MongoDB)
7. Add to Cart
8. Remove from Cart / update quantity
9. Place Order (checkout with shipping address)
10. My Orders page (order history)
11. Admin: Add Products
12. Admin: Delete Products

---

## 1. Prerequisites

- Node.js v18+ and npm installed
- A free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register) account

---

## 2. MongoDB Atlas Setup

1. Create a free cluster at https://cloud.mongodb.com
2. Under **Database Access**, create a database user with a username/password.
3. Under **Network Access**, add your IP address (or `0.0.0.0/0` for development).
4. Click **Connect → Drivers**, copy the connection string. It looks like:
   ```
   mongodb+srv://<username>:<password>@<cluster-url>/?retryWrites=true&w=majority
   ```
5. Add a database name before the `?`, e.g. `.../ecommerce?retryWrites=true...`
6. Paste this into `server/.env` as `MONGO_URI`.

---

## 3. Folder Creation Commands (already done in this delivery, shown for reference)

```bash
mkdir ecommerce-store
cd ecommerce-store

mkdir server
mkdir server/controllers server/models server/routes server/middleware server/config

npm create vite@latest client -- --template react
```

---

## 4. Install Dependencies

### Backend

```bash
cd server
npm install express mongoose dotenv cors bcryptjs jsonwebtoken
npm install -D nodemon
```

### Frontend

```bash
cd ../client
npm install
npm install axios react-router-dom
npm install -D tailwindcss @tailwindcss/postcss postcss autoprefixer
```

> This project already ships with complete `package.json` files in both
> `client/` and `server/` — running `npm install` inside each folder installs
> everything listed above automatically.

---

## 5. Environment Variables

### server/.env
Copy `server/.env.example` to `server/.env` and fill in your values:

```
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-url>/ecommerce?retryWrites=true&w=majority
PORT=5000
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

### client/.env
Copy `client/.env.example` to `client/.env`:

```
VITE_API_URL=http://localhost:5000/api
```

---

## 6. Seed Sample Data (optional but recommended)

This creates an admin account and 6 sample products so you can test immediately:

```bash
cd server
npm run seed
```

This will print:
```
Admin Login Credentials:
Email: admin@example.com
Password: admin123
```

---

## 7. Run the Project

### Start the backend (Terminal 1)

```bash
cd server
npm run dev
```
The API runs on **http://localhost:5000**

### Start the frontend (Terminal 2)

```bash
cd client
npm run dev
```
The app runs on **http://localhost:5173**

Open http://localhost:5173 in your browser.

---

## 8. All Terminal Commands (in exact order)

```bash
# 1. Create project root
mkdir ecommerce-store
cd ecommerce-store

# 2. Create backend folders
mkdir server
mkdir server/controllers server/models server/routes server/middleware server/config

# 3. Initialize backend
cd server
npm init -y
npm install express mongoose dotenv cors bcryptjs jsonwebtoken
npm install -D nodemon
# (then create all server files as provided)
cp .env.example .env
# edit .env with your MongoDB Atlas URI

npm run seed       # optional: creates admin + sample products
npm run dev        # starts backend on port 5000

# 4. In a new terminal, create frontend
cd ..
npm create vite@latest client -- --template react
cd client
npm install
npm install axios react-router-dom
npm install -D tailwindcss @tailwindcss/postcss postcss autoprefixer
# (then create all client files as provided)
cp .env.example .env

npm run dev         # starts frontend on port 5173
```

---

## 9. API Reference

### Auth — `/api/auth`
| Method | Endpoint         | Access  | Description           |
|--------|-------------------|---------|------------------------|
| POST   | `/register`       | Public  | Register a new user   |
| POST   | `/login`          | Public  | Login & receive JWT   |
| GET    | `/profile`        | Private | Get logged-in user    |

### Products — `/api/products`
| Method | Endpoint  | Access       | Description              |
|--------|-----------|--------------|---------------------------|
| GET    | `/`       | Public       | Get all products (supports `?keyword=` & `?category=`) |
| GET    | `/:id`    | Public       | Get single product       |
| POST   | `/`       | Admin only   | Create a new product     |
| PUT    | `/:id`    | Admin only   | Update a product         |
| DELETE | `/:id`    | Admin only   | Delete a product         |

### Cart — `/api/cart`
| Method | Endpoint        | Access  | Description                |
|--------|------------------|---------|------------------------------|
| GET    | `/`              | Private | Get current user's cart    |
| POST   | `/`              | Private | Add item to cart `{productId, quantity}` |
| PUT    | `/:productId`    | Private | Update quantity `{quantity}` |
| DELETE | `/:productId`    | Private | Remove item from cart      |
| DELETE | `/`              | Private | Clear entire cart          |

### Orders — `/api/orders`
| Method | Endpoint         | Access     | Description                  |
|--------|-------------------|------------|--------------------------------|
| POST   | `/`               | Private    | Place an order from the cart  |
| GET    | `/myorders`       | Private    | Get logged-in user's orders   |
| GET    | `/:id`            | Private    | Get a single order            |
| GET    | `/`               | Admin only | Get all orders                |
| PUT    | `/:id/status`     | Admin only | Update order status           |

All `Private`/`Admin only` routes require an `Authorization: Bearer <token>` header.

---

## 10. Making a User an Admin

By default, every registered user has the `user` role. To make someone an admin,
either:
- Run `npm run seed` (creates `admin@example.com` / `admin123`), or
- Manually update their document in MongoDB Atlas: set `role: "admin"` on their
  user document via the Atlas web UI or MongoDB Compass.

---

## 11. Production Build

```bash
cd client
npm run build      # outputs static files to client/dist
```

Deploy `client/dist` to any static host (Vercel, Netlify, etc.), and deploy
`server/` to a Node host (Render, Railway, etc.) with the same environment
variables set. Update `CLIENT_URL` in the server's `.env` and `VITE_API_URL`
in the client's `.env` to your production URLs.

---

## Troubleshooting

- **`MongoServerError: bad auth`** — double check your Atlas username/password in `MONGO_URI`.
- **CORS errors** — make sure `CLIENT_URL` in `server/.env` matches the URL your frontend runs on.
- **401 Unauthorized on protected routes** — make sure you're logged in; the JWT is stored in `localStorage` under `userInfo` and attached automatically by the Axios interceptor.
- **Cart/Orders empty after login** — the cart and orders are tied to the logged-in user's account in MongoDB; log in with the same account used to add items.
