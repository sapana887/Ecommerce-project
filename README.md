# React E-Commerce App

A responsive e-commerce product store built with **React.js**, **React Router**, and the **DummyJSON API**.

## 🚀 Features

### 🏠 Home & Product Listing

- Fetch products from DummyJSON API
- Display product images, titles, categories, ratings, and prices
- Search products by title
- Filter products by category
- Combine search and category filtering
- Sort products by price (low to high and high to low)
- Sort products alphabetically (A to Z and Z to A)
- Combine search, category filtering, and sorting
- Loading state while fetching products
- Error handling when the API request fails
- Responsive product grid
- Reusable `ProductCard` component

### 📦 Product Details

- View Details button for each product
- Dedicated product details page
- Dynamic product routes using `/products/:id`
- Display product image, title, category, rating, price, and description
- Add products to cart from the product details page
- Back to Products navigation
- Reusable `ProductDetails` component

### 🛒 Shopping Cart

- Add products to shopping cart
- Display dynamic cart item count
- Increase product quantity
- Decrease product quantity
- Remove products from cart
- Display individual product subtotals
- Calculate cart subtotal
- Calculate shipping cost
- Free shipping for orders over $100
- Display total number of items
- Calculate final cart total
- Clear entire cart
- Continue shopping from cart
- Checkout functionality
- Save cart data using `localStorage`
- Restore cart data after page refresh

### 🔐 Login & Signup

- Separate Login page (`/login`)
- Separate Signup page (`/signup`)
- Login and signup navigation
- Continue as Guest
- Required form fields
- Password minimum 8-character validation
- Confirm password validation
- Login/signup navigation to the store

> **Note:** Login and signup are currently UI-based. Real user authentication and account creation will be added later with a backend.

### 🧭 Navigation & Routing

- Client-side routing using React Router
- Home route (`/`)
- Cart route (`/cart`)
- Login route (`/login`)
- Signup route (`/signup`)
- Dynamic product details route (`/products/:id`)
- Navigation using `useNavigate()`
- Access dynamic route parameters using `useParams()`
- Shared store layout for Home and Cart pages
- 404 Not Found page for invalid routes
- Browser back navigation

## 🛠️ Technologies Used

- React.js
- Vite
- JavaScript
- CSS
- React Router
- Fetch API
- DummyJSON API
- localStorage
- React `useState`
- React `useEffect`
- React Router `BrowserRouter`
- React Router `Routes` and `Route`
- React Router `useNavigate` and `useParams`

## 📁 Project Structure

```text
src/
├── components/
│   ├── ProductCard.jsx
│   ├── Login.jsx
│   ├── Signup.jsx
│   ├── ProductDetails.jsx
│   └── NotFound.jsx
│
├── App.jsx
├── index.css
└── main.jsx
```

## ⚙️ Installation

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Go into the project folder:

```bash
cd react-ecommerce-app
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL shown in your terminal.

## 🔗 API

This project uses the **DummyJSON API** to retrieve product data.

API endpoint:

```text
https://dummyjson.com/products?limit=100
```

## 🎯 Project Overview

This project demonstrates how to build a React e-commerce application using an external API, React state management, reusable components, and client-side routing.

The application includes the following flow:

```text
React
   ↓
React Router
   ↓
Home / Login / Signup / Cart
   ↓
Fetch API
   ↓
DummyJSON API
   ↓
Product Data
   ↓
React Components
   ↓
Search & Category Filtering
   ↓
Product Sorting
   ↓
Product Details
   ↓
Add to Cart
   ↓
Quantity Management
   ↓
Cart State
   ↓
Cart Subtotal
   ↓
Shipping Calculation
   ↓
Final Total
   ↓
Checkout
   ↓
localStorage
   ↓
Cart Restored After Refresh
```

## 📌 Future Improvements

Possible features for future versions:

- Real user authentication
- User profile
- Order history
- Real checkout/payment integration
- Backend API
- Database integration
- Admin dashboard
- Product management
  - Add products
  - Edit products
  - Delete products
  - Manage product inventory
  - Manage product categories
  - Manage product information