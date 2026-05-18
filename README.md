# 📦 ProductHub — MERN Stack Product Management System

A full-stack product management application built with **MongoDB, Express.js, React.js, and Node.js**.

---

## ✨ Features

| Feature              | Description                                  |
|----------------------|----------------------------------------------|
| 📋 View Products     | Browse all products with search & filter     |
| ➕ Add Product       | Create new products with validation          |
| 👁 Product Details   | View full product information                |
| ✏️ Edit Product      | Update any product field                     |
| 🗑️ Delete Product   | Remove products with confirmation modal      |
| 🔍 Search & Filter  | Search by name, filter by category & sort    |
| 📊 Stats Dashboard  | Live inventory value, stock metrics          |
| 📱 Responsive UI    | Works on desktop, tablet, and mobile         |

---

## 🏗️ Folder Structure

```
mern-product-manager/
│
├── server/                         # Node.js + Express backend
│   ├── config/
│   │   └── db.js                   # MongoDB connection
│   ├── middleware/
│   │   └── errorHandler.js         # Global error handling
│   ├── models/
│   │   └── Product.js              # Mongoose schema/model
│   ├── routes/
│   │   └── productRoutes.js        # REST API routes
│   ├── .env                        # Environment variables
│   ├── index.js                    # Express server entry point
│   └── package.json
│
├── client/                         # React.js frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx          # Navigation bar
│   │   │   ├── ProductCard.jsx     # Product card component
│   │   │   ├── ProductForm.jsx     # Shared add/edit form
│   │   │   ├── ConfirmModal.jsx    # Delete confirmation
│   │   │   └── Spinner.jsx         # Loading indicator
│   │   ├── pages/
│   │   │   ├── HomePage.jsx        # Product listing
│   │   │   ├── AddProductPage.jsx  # Add new product
│   │   │   ├── ProductDetailPage.jsx # Product details
│   │   │   ├── EditProductPage.jsx # Edit product
│   │   │   └── NotFoundPage.jsx    # 404 page
│   │   ├── styles/
│   │   │   └── global.css          # All CSS styles
│   │   ├── utils/
│   │   │   └── api.js              # API utility functions
│   │   ├── App.js                  # Router & app shell
│   │   └── index.js                # React entry point
│   └── package.json
│
├── screenshots/                    # Project screenshots
│   ├── Dashboardpage.png
│   ├── add-product.png
│   ├── updateproduct.png
│   ├── deleteproduct.png
│   └── mongodb.png
│
├── .gitignore
└── README.md
```

---

## 🚀 Step-by-Step Setup Guide

### Prerequisites

Make sure these are installed on your machine:
- [Node.js](https://nodejs.org/) (v16 or higher)
- [MongoDB](https://www.mongodb.com/) (local) OR a [MongoDB Atlas](https://www.mongodb.com/atlas) account (free cloud)
- [Git](https://git-scm.com/) (optional)

---

### Step 1 — Clone / Download the Project

```bash
# If using git:
git clone <your-repo-url>
cd mern-product-manager

# OR just unzip the downloaded folder and cd into it
cd mern-product-manager
```

---

### Step 2 — Set Up MongoDB

**Option A: Local MongoDB**
1. Install MongoDB Community Edition from https://www.mongodb.com/try/download/community
2. Start MongoDB: `mongod` (or it runs as a service on Windows)
3. Your connection string: `mongodb://localhost:27017/productmanager`

**Option B: MongoDB Atlas (Free Cloud)**
1. Go to https://www.mongodb.com/atlas and create a free account
2. Create a new **Free Cluster**
3. Click **Connect** → **Connect your application**
4. Copy the connection string (looks like `mongodb+srv://username:password@cluster.mongodb.net/productmanager`)
5. Replace `<password>` with your actual password

---

### Step 3 — Configure the Backend

```bash
cd server
```

Open `server/.env` and update the MongoDB URI:

```env
# For local MongoDB:
MONGO_URI=mongodb://localhost:27017/productmanager

# For MongoDB Atlas:
MONGO_URI=mongodb+srv://yourUsername:yourPassword@cluster0.xxxxx.mongodb.net/productmanager

PORT=5000
NODE_ENV=development
```

---

### Step 4 — Install Backend Dependencies

```bash
# Make sure you're in the server/ folder
cd server
npm install
```

This installs: `express`, `mongoose`, `cors`, `dotenv`, `nodemon`

---

### Step 5 — Install Frontend Dependencies

```bash
# Open a NEW terminal tab/window
cd client
npm install
```

This installs: `react`, `react-dom`, `react-router-dom`, `react-scripts`

---

### Step 6 — Run the Application

**Terminal 1 — Start Backend Server:**
```bash
cd server
npm run dev        # Uses nodemon (auto-restarts on file changes)
# OR
npm start          # Uses node (no auto-restart)
```

You should see:
```
✅ MongoDB Connected: localhost
🚀 Server running in development mode on port 5000
📡 API available at: http://localhost:5000/api/products
```

**Terminal 2 — Start Frontend:**
```bash
cd client
npm start
```

You should see:
```
Compiled successfully!
Local: http://localhost:3000
```

---

### Step 7 — Open the App

Navigate to **http://localhost:3000** in your browser. 🎉

---

## 🔌 REST API Endpoints

| Method | Endpoint                | Description              |
|--------|-------------------------|--------------------------|
| GET    | `/api/products`         | Get all products         |
| GET    | `/api/products?search=` | Search products          |
| GET    | `/api/products?category=Electronics` | Filter by category |
| GET    | `/api/products?sort=price_asc` | Sort products    |
| GET    | `/api/products/:id`     | Get single product       |
| POST   | `/api/products`         | Create new product       |
| PUT    | `/api/products/:id`     | Update product           |
| DELETE | `/api/products/:id`     | Delete product           |

### Example API Request (Add Product)

```json
POST /api/products
Content-Type: application/json

{
  "name": "Wireless Headphones",
  "description": "Premium noise-cancelling headphones",
  "price": 2999,
  "category": "Electronics",
  "stock": 50,
  "imageUrl": "https://example.com/headphones.jpg",
  "rating": 4.5
}
```

### Example API Response

```json
{
  "success": true,
  "message": "Product created successfully",
  "data": {
    "_id": "6591b2a...",
    "name": "Wireless Headphones",
    "description": "Premium noise-cancelling headphones",
    "price": 2999,
    "category": "Electronics",
    "stock": 50,
    "imageUrl": "https://example.com/headphones.jpg",
    "rating": 4.5,
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

---

## 🗄️ MongoDB Schema

```javascript
Product {
  name:        String  (required, max 100 chars)
  description: String  (required, max 1000 chars)
  price:       Number  (required, min 0)
  category:    String  (required, enum: Electronics|Clothing|Food|Books|Sports|Home|Beauty|Toys|Other)
  stock:       Number  (required, min 0, default 0)
  imageUrl:    String  (optional)
  rating:      Number  (0-5, default 0)
  createdAt:   Date    (auto-generated)
  updatedAt:   Date    (auto-generated)
}
```

---

## 🔄 Project Workflow

```
User Browser (React)
        │
        │ HTTP Requests (fetch API)
        ▼
Express.js Server (port 5000)
        │
        │ req → Middleware (CORS, JSON parser)
        │ req → Router (/api/products)
        │ req → Controller logic in route handlers
        │
        ▼
Mongoose ODM
        │
        ▼
MongoDB Database
        │
        │ Response flows back up the chain
        ▼
JSON Response → React State → Re-render UI
```

---

## 🛠️ Technologies Used

| Technology    | Version | Purpose                          |
|---------------|---------|----------------------------------|
| React.js      | 18.x    | Frontend UI library              |
| React Router  | 6.x     | Client-side routing              |
| Node.js       | 16+     | JavaScript runtime (backend)     |
| Express.js    | 4.x     | Web framework for Node.js        |
| MongoDB       | 6.x     | NoSQL database                   |
| Mongoose      | 8.x     | MongoDB ODM for Node.js          |
| CORS          | 2.x     | Cross-origin resource sharing    |
| dotenv        | 16.x    | Environment variable management  |
| nodemon       | 3.x     | Dev server auto-restart          |
| CSS3          | —       | Styling (no external frameworks) |

---

## 📄 Resume Description

> **MERN Stack Product Management System** | React.js, Node.js, Express.js, MongoDB
>
> Developed a full-stack CRUD web application using the MERN stack for managing product inventory. Implemented RESTful API with Express.js featuring search, filter, and sort functionality. Built a responsive React frontend with React Router v6 for client-side navigation. Used Mongoose ODM for MongoDB schema validation, and implemented centralized error handling, loading states, and confirmation modals for an optimized user experience.

---

## 🐛 Troubleshooting

**MongoDB connection fails:**
- Check your MONGO_URI in `.env`
- For Atlas: whitelist your IP in Network Access settings
- Ensure MongoDB service is running locally: `brew services start mongodb-community` (Mac) or check Services (Windows)

**CORS error in browser:**
- Make sure backend is running on port 5000
- Check the `proxy` in `client/package.json` is set to `http://localhost:5000`

**Port already in use:**
- Backend: change `PORT` in `.env`
- Frontend: `PORT=3001 npm start` (Mac/Linux) or set PORT in Windows environment

**npm install fails:**
- Try deleting `node_modules` and `package-lock.json`, then run `npm install` again

---

## 📝 License

MIT — free to use for learning and projects.
