# E-Commerce RESTful APIs

This backend project provides 23 RESTful APIs for a complete e-commerce system.
It includes user authentication, product management, cart operations, and favorites features.

## User APIs

- POST /register → Register new user with avatar upload
- POST /login → User login and token generation
- GET /allusers → Get all users (Admin only)
- GET /profile → Get logged-in user profile
- PUT /profile → Update user info and avatar
- DELETE /profile → Delete own account
- DELETE /profile/:id → Delete any user (Admin only)

## Product APIs

- GET /products → Get all products
- GET /products/search → Search by name, price, or category
- GET /categorys → Get all categories
- POST /products → Add product with image (Admin only)
- PUT /products/:id → Update product info (Admin only)
- DELETE /products/:id → Delete one product (Admin only)
- DELETE /products → Delete all products (Admin only)

## Cart APIs

- GET /cart → Get user cart items
- POST /cart → Add product to cart
- PUT /cart/:productId → Update quantity
- DELETE /cart/:productId → Remove product
- DELETE /cart → Clear entire cart

## Favorite APIs

- GET /favorite → Get all favorite products
- POST /favorite/:productId → Add product to favorites
- DELETE /favorite/:productId → Remove product from favorites
- DELETE /favorite → Delete all favorites

---

**Tech Used:** Node.js, Express.js, MongoDB, JWT, Multer  
**Total APIs:** 23  
**Project Type:** RESTful Backend System for E-Commerce Platform

---

**Developed by:** Mazen Ahmed  
Frontend & Backend Developer
