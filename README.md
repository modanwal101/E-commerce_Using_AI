# LuxeMarket MERN E-Commerce

A professional MERN storefront built for modern online shopping. LuxeMarket combines a React + Vite frontend with an Express + MongoDB backend for a fast, responsive e-commerce experience.

## Features

- Mobile-first product catalog, detail pages, and cart flow
- User authentication with register, login, and secure session support
- Product browsing, search, and filtered listings
- Order creation and order history flow
- Admin product creation endpoint
- Secure backend middleware: Helmet, rate limiting, CORS
- Tailwind-powered responsive UI with dark mode readiness

## Tech Stack

- **Frontend:** React, Vite, Tailwind CSS, React Router, Axios
- **Backend:** Node.js, Express, MongoDB, Mongoose
- **Authentication:** JWT via express middleware
- **Dev Tools:** dotenv, concurrently, express-rate-limit, cookie-parser

## Installation

1. Clone the repository

```bash
git clone <your-repo-url>
cd mern-ecommerce
```

2. Install backend dependencies

```bash
npm install
```

3. Install frontend dependencies

```bash
cd client
npm install
cd ..
```

4. Create a `.env` file in the project root

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/luxemarket
JWT_SECRET=your_jwt_secret
```

5. Start the app

```bash
npm run dev
```

Open the frontend at `http://localhost:5173` and the backend at `http://localhost:5000`.

## Environment Variables

| Variable | Description |
| --- | --- |
| `PORT` | Server port for Express |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret used to sign JWT tokens |

## API Documentation

### Auth

- `POST /api/auth/register` - register a new user
- `POST /api/auth/login` - authenticate existing user
- `POST /api/auth/logout` - sign out user

### Products

- `GET /api/products` - get product list
- `GET /api/products/:slug` - get product by slug
- `POST /api/products` - create product (admin only)

### Orders

- `POST /api/orders` - place a new order
- `GET /api/orders` - get orders for authenticated user

## Folder Structure

```text
mern-ecommerce/
├── client/                # React frontend
│   ├── public/            # Static assets
│   ├── src/               # React source files
│   │   ├── components/
│   │   ├── contexts/
│   │   ├── pages/
│   │   ├── services/
│   │   └── index.css
│   ├── package.json
│   └── vite.config.js
├── config/                # Database connection and config
├── controllers/           # Express route handlers
├── middleware/            # Auth and request middleware
├── models/                # Mongoose schemas
├── routes/                # API routes
├── server.js              # Backend entrypoint
├── package.json           # Backend dependencies and scripts
├── .gitignore             # Files to ignore in git
└── README.md              # Project documentation
```

## Screenshots

Add screenshots after finalizing the UI:

- `screenshots/home.png`
- `screenshots/shop.png`
- `screenshots/product-detail.png`
- `screenshots/cart-checkout.png`

## Notes

- Ensure MongoDB is running locally or use a remote MongoDB URI.
- The frontend and backend are started together with `npm run dev`.
- Use the `.gitignore` file to keep build artifacts and local environment files out of git.

