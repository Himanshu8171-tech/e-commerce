# ShopZone — MERN E-Commerce App

A full-stack e-commerce website built with MongoDB, Express, React, and Node.js.
Features session-based authentication, product browsing, cart, orders, and an admin panel.

---

## Requirements (install these first)

| Tool | Download Link |
|------|--------------|
| **Node.js** (v18 or above) | https://nodejs.org |
| **MongoDB Community** | https://www.mongodb.com/try/download/community |

> After installing MongoDB, make sure it is running before starting the backend.

---

## Setup Steps

### 1. Extract / Clone the project

Unzip the project folder. You should see:
```
e-commerce/
├── backend/
├── frontend/
└── README.md
```

---

### 2. Setup the Backend

Open a terminal and go to the backend folder:

```bash
cd e-commerce/backend
```

**Install dependencies:**
```bash
npm install
```

**Create the `.env` file:**

Copy the example file and rename it:
```bash
# Windows
copy .env.example .env

# Mac / Linux
cp .env.example .env
```

Then open `.env` and fill in your values:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/ecommerce
SESSION_SECRET=any_long_random_string_here
NODE_ENV=development
ADMIN_EMAIL=admin@shopzone.com
```

> `ADMIN_EMAIL` — whoever registers with this email becomes the Admin.
> `SESSION_SECRET` — write any random text (e.g. `mysecret123abc`).

**Start the backend:**
```bash
npm run dev
```

You should see:
```
Server running on port 5000
MongoDB connected
```

---

### 3. Setup the Frontend

Open a **new terminal** and go to the frontend folder:

```bash
cd e-commerce/frontend
```

**Install dependencies:**
```bash
npm install
```

**Start the frontend:**
```bash
npm run dev
```

You should see:
```
VITE ready at http://localhost:5173
```

---

### 4. Seed Products (first time only)

Open your browser and go to:
```
http://localhost:5173
```

To load 100 products into the database, either:

**Option A** — Open a new terminal and run:
```bash
curl -X POST http://localhost:5000/api/products/seed
```

**Option B** — Login as Admin first, then go to `/admin` and click **"Load 100 Products from DummyJSON"**.

---

## Running the Project (every time after setup)

You need **2 terminals** running at the same time:

| Terminal | Folder | Command |
|----------|--------|---------|
| Terminal 1 | `backend/` | `npm run dev` |
| Terminal 2 | `frontend/` | `npm run dev` |

Then open: **http://localhost:5173**

---

## Admin Panel

1. Register a new account using the email you set as `ADMIN_EMAIL` in `.env`
2. You will see an **⚙ Admin** link in the navbar
3. Go to `/admin` to add products, delete products, or reload from DummyJSON

---

## Features

- Register / Login / Logout (session-based auth)
- Browse 100+ products with search and category filter
- Product detail page
- Add to cart, update quantity, remove items
- Place orders with delivery address
- View order history
- Admin Panel (add / delete products, seed data)
