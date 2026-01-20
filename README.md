
# 🛒 ShopSphere
## Live Link: https://shopsphere-zeta.vercel.app/


## 📌 Project Description

**ShopSphere** is a modern e-commerce web application built with **Next.js** and **React** that allows users to browse products, view detailed item information, and explore featured categories. The application emphasizes clean UI, performance, and scalability by leveraging server-side rendering and a separate Express.js backend API.

The platform provides a seamless shopping experience with curated product listings, feature highlights, testimonials, and a responsive design optimized for all devices.

---

## ⚙️ Technologies Used

### Frontend

* **Next.js**
* **React**
* **React Icons**
* **React Hot Toast**
* **Tailwind CSS**

### Backend

* **Node.js**
* **Express.js**
* **CORS**

### Deployment

* **Netlify** (Frontend)
* **Vercel** (Backend API)

---

## 🚀 Setup & Installation Instructions

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/wali999/shop-sphere.git

```

### 2️⃣ Install Client Dependencies

```bash
npm install
```

### 3️⃣ Install Server Dependencies

```bash
cd server
npm install
```

### 4️⃣ Run the Development Servers

#### Frontend (Next.js)

```bash
npm run dev
```

Runs on: `http://localhost:3000`

#### Backend (Express.js)

```bash
node index.js
```

Runs on: `http://localhost:5000` (or configured port)

---

## 🧭 Route Summary

### Frontend Routes

| Route         | Description                                              |
| ------------- | -------------------------------------------------------- |
| `/`           | Home page with hero, featured items, categories, and CTA |
| `/items`      | Displays all available products                          |
| `/items/[id]` | Shows detailed information for a specific item           |
| `/login`      | User authentication page                                 |
| `/add-item`   | Add new product (restricted/authorized users)            |

### Backend API Routes

| Endpoint     | Method | Description                  |
| ------------ | ------ | ---------------------------- |
| `/items`     | GET    | Fetch all products           |
| `/items/:id` | GET    | Fetch single product details |

---

## ✨ Implemented Features

* Responsive homepage with multiple sections
* Dynamic product listing from backend API
* Product detail pages using dynamic routing
* Reusable UI components
* Server-side data fetching
* Clean and scalable folder structure
* Express-based REST API
* Secure cross-origin handling using CORS

---

## 🔍 Feature Breakdown

### 🏠 Home Page

* **Hero Section**: Highlights the platform value with CTA buttons
* **Popular Items**: Displays trending or featured products
* **Categories Section**: Helps users explore product categories
* **Features Section**: Highlights delivery, security, and quality
* **Testimonials**: Builds trust with customer feedback
* **Newsletter Section**: Encourages user engagement
* **Call To Action**: Drives users to browse products or log in

---

### 🛍️ Items Listing

* Fetches data from Express backend
* Displays products using reusable `ItemCard` component
* Responsive grid layout
* Server-side fetching with `cache: "no-store"`

---

### 📦 Item Details

* Dynamic routing using `/items/[id]`
* Displays detailed product information
* SEO-friendly page rendering

---

### 🔐 Authentication Context

* Centralized authentication handling using React Context
* Ready for future user-based feature expansion

---

## 📁 Project Structure (Simplified)

```
NEXTJS-APP
├── server
│   ├── index.js
│   ├── package.json
├── src
│   ├── app
│   │   ├── items
│   │   │   └── [id]
│   │   ├── login
│   │   ├── add-item
│   │   ├── page.jsx
│   │   └── layout.jsx
│   ├── components
│   ├── context
│   └── globals.css
```

---

## 📌 Future Enhancements

* User authentication & authorization
* Shopping cart functionality
* Payment gateway integration
* Admin dashboard
* Product reviews and ratings

---

## 👤 Author

**ShopSphere**
Developed as a full-stack Next.js & Express project.

