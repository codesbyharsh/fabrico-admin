# 🧭 Fabrico Admin — admin panel and API

The back office for [Fabrico](https://github.com/codesbyharsh/fabrico-client), a full-stack e-commerce platform on MongoDB, Express, React and Node.js (Jul 2025 – Sep 2025). This repository holds the **admin panel** and the **API it uses**; the customer storefront is in [fabrico-client](https://github.com/codesbyharsh/fabrico-client). Both share one database, so a product added here appears in the store straight away.

<p align="center">
  <a href="https://fabrico-client.vercel.app/"><img src="https://img.shields.io/badge/Live%20store-fabrico--client.vercel.app-1F4E79?style=for-the-badge&logo=vercel&logoColor=white" alt="Live store" /></a>
  <a href="https://github.com/codesbyharsh/fabrico-client"><img src="https://img.shields.io/badge/Storefront%20%2B%20API-fabrico--client-181717?style=for-the-badge&logo=github&logoColor=white" alt="Storefront repo" /></a>
</p>

---

## What it does

- **Dashboard** with sales and order analytics
- **Products and variants**: create, edit and delete, with images uploaded to Cloudinary
- **Orders**: move orders through payment, delivery, cancellation and return states; assign riders
- **Delivery pincodes**: maintain the list of serviceable pincodes that the storefront checks at checkout (`seedPincodes.js` loads a starting set)
- **Riders**: add and manage delivery partners, and see each rider's last reported location
- **Reviews** moderation
- Admin login with email verification, forgot-password flow, and a profile page to change credentials
- Rate limiting on the auth endpoints

## Repository layout

```
admin-fabrico/   React (Vite) admin panel — Tailwind CSS, Headless UI, Heroicons, react-hot-toast
backend/         Express API — Mongoose, JWT and bcrypt, Cloudinary, Multer, Nodemailer, express-rate-limit
```

`backend/routes`: `auth`, `Products`, `orders`, `PincodeRoutes`, `reviewRoutes`, `riderRoutes`.

---

## Run locally

Prerequisites: Node.js 18+, a MongoDB database, a Cloudinary account and a Gmail app password for verification emails.

### 1. API

```bash
cd backend
npm install
```

`backend/.env`:

```bash
PORT=5000
NODE_ENV=development
MONGODB_URI=
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
EMAIL_USER=            # Gmail address that sends verification mails
EMAIL_PASS=            # its app password
```

```bash
node seedPincodes.js   # optional: load the starting pincodes
npm run dev            # http://localhost:5000
```

### 2. Admin panel

```bash
cd admin-fabrico
npm install
echo "VITE_API_URL=http://localhost:5000" > .env
npm run dev            # http://localhost:5173
```

---

**Harshal Jadhav** · [Portfolio](https://portfolio-harshal-jadhav.vercel.app) · [LinkedIn](https://linkedin.com/in/codesbyharsh) · jadhavh655@gmail.com
