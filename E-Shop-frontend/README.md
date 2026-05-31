# UrbanWear E-Commerce System

UrbanWear is a portfolio side project for a modern fashion e-commerce website.  
The project currently includes a responsive storefront with a hero slider, a dynamic product catalog, search and category filters, cart functionality, local stock controls, and persistent cart data through `localStorage`.

The next development phase will introduce a PHP and MySQL backend through XAMPP, followed by an admin panel for product and stock management.

---

## Repository Description

**Responsive e-commerce side project with a dynamic product catalog, cart and stock controls, evolving toward a PHP/MySQL admin panel.**

---

## Current Features

### Storefront
- Responsive fashion e-commerce homepage
- Sticky navigation bar
- Automatic hero image slider
- Previous and next slider controls
- Featured product catalog
- Product search
- Category filters
- Product badges such as `New` and `Best Seller`
- Remaining-stock indication
- Disabled purchase button when a product is out of stock

### Shopping Cart
- Add products to cart
- Cart counter in the navigation bar
- Increase or decrease product quantities
- Remove products from cart
- Automatic subtotal and total calculation
- Stock-limit validation
- Persistent cart data using `localStorage`
- Empty-cart state
- Demo checkout message

---

## Technologies Used

### Current Frontend
- HTML5
- CSS3
- Vanilla JavaScript
- Browser `localStorage`

### Planned Backend
- PHP
- MySQL
- XAMPP
- phpMyAdmin

### Possible Future Upgrade
- React frontend
- REST-style API
- User authentication
- Deployment of the frontend and backend

---

## Project Structure

```text
urbanwear-ecommerce-system/
│
├── index.html
├── cart.html
│
├── css/
│   └── style.css
│
├── js/
│   ├── products.js
│   └── app.js
│
├── images/
│   ├── hero1.jpg
│   ├── hero2.jpg
│   ├── hero3.jpg
│   ├── jacket1.jpg
│   ├── shirt1.jpg
│   └── pants1.jpg
│
└── README.md
```

---

## How the Current Version Works

The product data are currently stored in:

```text
js/products.js
```

Example:

```javascript
const products = {
  jacket: {
    id: "jacket",
    name: "Black Jacket",
    category: "Outerwear",
    price: 79.90,
    stock: 8,
    image: "images/jacket1.jpg",
    badge: "New"
  }
};
```

The main JavaScript file:

```text
js/app.js
```

is responsible for:
- rendering product cards dynamically,
- filtering products,
- searching products,
- managing cart actions,
- validating stock limits,
- updating totals,
- storing cart data in `localStorage`.

---

## Run the Current Frontend Locally

### Option 1 — Live Server in VS Code

1. Open the project folder in VS Code.
2. Install the **Live Server** extension if needed.
3. Right-click `index.html`.
4. Select:

```text
Open with Live Server
```

### Option 2 — XAMPP

1. Copy the project folder into:

```text
C:\xampp\htdocs\
```

2. Rename the folder if needed:

```text
urbanwear
```

3. Start **Apache** from the XAMPP Control Panel.
4. Open:

```text
http://localhost/urbanwear/
```

---

## Planned Database Schema

The backend version will use the following MySQL tables.

### `users`

```text
id
first_name
last_name
email
password_hash
role
created_at
```

The `role` field will distinguish between:
- `customer`
- `admin`

### `categories`

```text
id
name
slug
```

### `products`

```text
id
category_id
name
description
price
stock
image
badge
is_active
created_at
updated_at
```

### `orders`

```text
id
user_id
status
total_amount
created_at
updated_at
```

### `order_items`

```text
id
order_id
product_id
quantity
unit_price
```

---

## Planned Backend Flow

The temporary JavaScript product file will later be replaced by a MySQL database.

```text
Browser
  ↓
app.js
  ↓ fetch()
PHP API
  ↓
MySQL database
  ↓
JSON response
  ↓
app.js
  ↓
Product cards rendered in the storefront
```

---

## Development Roadmap

### Phase 1 — Frontend MVP
- [x] Responsive homepage
- [x] Hero slider
- [x] Dynamic product rendering
- [x] Search and category filtering
- [x] Shopping cart
- [x] Cart persistence with `localStorage`
- [x] Stock-limit validation

### Phase 2 — PHP and MySQL Backend
- [ ] Create MySQL database
- [ ] Create `categories` table
- [ ] Create `products` table
- [ ] Connect PHP to MySQL
- [ ] Return products through a PHP endpoint
- [ ] Replace `products.js` with database data

### Phase 3 — Admin Panel
- [ ] Admin login
- [ ] Add product form
- [ ] Edit product form
- [ ] Update stock
- [ ] Activate or deactivate products
- [ ] Delete products
- [ ] View products in a management table

### Phase 4 — Orders and Customers
- [ ] Create `users` table
- [ ] Create `orders` table
- [ ] Create `order_items` table
- [ ] Add checkout form
- [ ] Save orders to MySQL
- [ ] Display orders in the admin panel
- [ ] Update order status

### Phase 5 — Optional Extensions
- [ ] Multiple product images
- [ ] Customer accounts
- [ ] Saved addresses
- [ ] Cart persistence across devices
- [ ] React frontend version
- [ ] Deployment

---

## Portfolio Value

This project demonstrates:
- semantic HTML structure,
- responsive CSS layout,
- DOM manipulation,
- dynamic rendering,
- state management with `localStorage`,
- product filtering and search,
- cart calculations,
- stock validation,
- progressive migration from a static frontend to a database-driven application.

---

## Screenshots

Add screenshots after the final frontend and admin-panel versions are complete.

Suggested structure:

```text
screenshots/
├── homepage.png
├── catalog.png
├── cart.png
└── admin-panel.png
```

Then include them in this README:

```markdown
![UrbanWear Homepage](screenshots/homepage.png)
```

---

## Status

The frontend MVP is functional.  
The PHP and MySQL backend is the next development phase.

---

## Author

Developed as a web development portfolio project.
