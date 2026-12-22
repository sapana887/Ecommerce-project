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

### 🛒 Shopping Cart

- Add products to shopping cart (logged-in users only)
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
- Restrict cart access for guest users

### ❤️ Wishlist

- Add products to wishlist using the heart button (logged-in users only)
- Toggle products in and out of wishlist
- Display saved products on a dedicated Wishlist page
- Display dynamic wishlist item count in navigation
- Remove products from wishlist
- Add wishlist products directly to cart
- Save wishlist data using `localStorage`
- Restore wishlist data after page refresh
- Go Back navigation from Wishlist page
- Disable wishlist button for guest users
- Restrict Wishlist page access for guest users

### 🔐 Login & Signup

- Separate Login page (`/login`)
- Separate Signup page (`/signup`)
- Login and signup navigation
- Required form fields
- Password minimum 8-character validation
- Confirm password validation
- Store registered users in `localStorage`
- Validate login credentials
- Display inline login validation errors
- Redirect to Home after successful login
- Redirect to Login after successful signup
- Maintain login state in the store layout

> **Note:** Authentication is currently a frontend demonstration using `localStorage`. It is not secure production authentication. Backend authentication and password hashing will be implemented later.

### 👤 User Profile

- Profile icon in the navigation bar
- Profile dropdown menu
- My Profile page (`/profile`)
- Display logged-in user's name and email
- Logout functionality
- Redirect to Home after logout
- Automatically show Login instead of the profile icon after logout

### 📋 My Orders

- Open the My Orders page from the profile dropdown
- Display an empty state when there are no orders
- Order history is not yet connected to checkout

### 🚫 Guest Access Restrictions

- Guests can browse products
- Guests can view product details
- Guests cannot add products to cart
- Guests cannot add products to wishlist
- Guests cannot access Cart or Wishlist pages
- Redirect guests to Login when accessing restricted navigation links
- Disable Add to Cart and Wishlist buttons for guests

### 🧭 Navigation & Routing

- Client-side routing using React Router
- Home route (`/`)
- Cart route (`/cart`)
- Wishlist route (`/wishlist`)
- Login route (`/login`)
- Signup route (`/signup`)
- Profile route (`/profile`)
- My Orders route (`/orders`)
- Dynamic product details route (`/products/:id`)
- Navigation using `useNavigate()`
- Access dynamic route parameters using `useParams()`
- Shared store layout for Home, Cart, and Wishlist pages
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
- React Context API
- React `createContext()` and `useContext()`
- React Router `BrowserRouter`
- React Router `Routes` and `Route`
- React Router `useNavigate` and `useParams`
- Vite environment variables
- Modular project structure

## 📁 Project Structure

```text
src/
├── assets/
├── components/
│   ├── ProductCard.jsx
│   └── StoreLayout.jsx
├── context/
│   ├── WishlistContext.js
│   └── WishlistProvider.jsx
├── pages/
│   ├── Login.jsx
│   ├── Signup.jsx
│   ├── ProductDetails.jsx
│   ├── Wishlist.jsx
│   ├── Profile.jsx
│   ├── Orders.jsx
│   └── NotFound.jsx
├── services/
│   └── productServices.js
├── utils/
│   ├── calculateShipping.js
│   ├── calculateTotal.js
│   └── formatPrice.js
├── App.css
├── App.jsx
├── index.css
└── main.jsx

.env
.env.example
.gitignore
package.json
vite.config.js
```

## ⚙️ Installation

Clone the repository:

```bash
git clone https://github.com/sapana887/Ecommerce-project.git
```

Go into the project folder:

```bash
cd react-ecommerce-app
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the project root and add:

```env
VITE_API_BASE_URL=https://dummyjson.com
```

Start the development server:

```bash
npm run dev
```

Open the local URL shown in your terminal.

## 🔗 API

This project uses the **DummyJSON API** to retrieve product data.

The API base URL is configured using a Vite environment variable:

```env
VITE_API_BASE_URL=https://dummyjson.com
```

Products endpoint:

```text
/products?limit=100
```

## 🎯 Project Overview

This project demonstrates how to build a React e-commerce application using an external API, React state management, Context API, reusable components, modular project organization, and client-side routing.

The application includes the following flow:

```text
React
   ↓
React Router
   ↓
Home / Login / Signup / Profile / Orders / Cart / Wishlist
   ↓
Product Services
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
Login Authentication (localStorage demo)
   ↓
Cart & Wishlist Access
   ↓
Cart State / Wishlist Context API
   ↓
localStorage
   ↓
Cart Calculations
   ↓
Checkout
```

## 📌 Future Improvements

- Real user authentication
- Secure backend authentication and password hashing
- User profile editing
- Connect checkout to order history
- Display completed orders on the My Orders page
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
- Responsive improvements for all pages
