# 🔧 CarHub — Auto Parts & Car Services

A full-stack MERN-style web application for buying car parts and booking car services.

---

## 🚀 Live Demo
> Coming soon after deployment

---

## 📸 Screenshots
> Add screenshots here after running the project

---

## ✅ Features

### Core
- [x] User registration with unique email and bcrypt password hashing
- [x] JWT login / logout
- [x] Protected routes — API middleware checks token, frontend redirects guests
- [x] Full CRUD for Car Parts and Services
- [x] User-owned data — users see only their own orders and bookings
- [x] Server-side input validation with clear error messages
- [x] Central error middleware with proper HTTP status codes
- [x] Responsive UI — works on mobile, tablet, desktop
- [x] Secrets in .env, never in Git — .env.example provided
- [x] README with setup steps, API list, features, tech stack

### Intermediate
- [x] Role-based access — user and admin roles
- [x] Admin can manage all parts, services, orders, bookings and users
- [x] Pagination with page and limit query params
- [x] Search and filter — text search, category, car brand
- [x] Sorting by price, name, newest
- [x] Profile page — update name, phone, change password
- [x] File upload — part images using multer
- [x] Loading states, empty states, error states, toast notifications
- [x] Admin dashboard with counts

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | HTML5, CSS3, JavaScript (ES Modules) |
| Backend | Node.js, Express.js |
| Database | MongoDB + Mongoose |
| Auth | JWT + bcryptjs |
| File Upload | Multer |
| Dev Tools | Nodemon, dotenv, morgan |

---

## 📁 Folder Structure

```
CarHub/
├── backend/
│   ├── server.js
│   ├── .env.example
│   ├── uploads/
│   └── src/
│       ├── app.js
│       ├── config/       db.js, constants.js
│       ├── models/       User, Part, Service, Order, Booking
│       ├── controllers/  auth, part, service, order, booking, dashboard
│       ├── routes/       all routes under /api/v1
│       ├── middlewares/  auth, error, validate, upload
│       └── utils/        ApiError, asyncHandler, generateToken
└── frontend/
    ├── index.html
    ├── css/              variables, base, layout, components
    ├── js/               config, api, auth, ui, cart
    └── pages/            login, register, parts, services, cart,
                          dashboard, admin, profile, orders, bookings
```

---

## ⚙️ Getting Started

### 1. Clone the repository
```
git clone https://github.com/Warrior-hub-999/carhub.git
cd carhub
```

### 2. Setup Backend
```
cd backend
npm install
cp .env.example .env
```
Fill in your `.env` values:
```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/carhub
JWT_SECRET=your_secret_key_here
JWT_EXPIRES_IN=7d
CLIENT_URL=http://127.0.0.1:5500
```

### 3. Run Backend
```
npm run dev
```
Server starts at `http://localhost:5000`

### 4. Run Frontend
Open `frontend/index.html` with VS Code Live Server.
Site opens at `http://127.0.0.1:5500/frontend/index.html`

### 5. Create Admin Account
Register a normal account, then run:
```
node makeAdmin.js
```
Edit the email in `makeAdmin.js` to match your registered email.

---

## 🔗 API Endpoints

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | /api/v1/auth/register | Public | Register |
| POST | /api/v1/auth/login | Public | Login |
| GET | /api/v1/auth/me | Private | Current user |
| GET | /api/v1/parts | Public | List parts |
| POST | /api/v1/parts | Admin | Add part |
| PUT | /api/v1/parts/:id | Admin | Update part |
| DELETE | /api/v1/parts/:id | Admin | Delete part |
| GET | /api/v1/services | Public | List services |
| POST | /api/v1/services | Admin | Add service |
| POST | /api/v1/orders | Private | Place order |
| GET | /api/v1/orders/my | Private | My orders |
| POST | /api/v1/bookings | Private | Book service |
| GET | /api/v1/bookings/my | Private | My bookings |
| GET | /api/v1/dashboard/admin | Admin | Admin stats |

---

## 🔐 Demo Credentials
Register an account to try the application. To grant admin access, update the target email in `backend/makeAdmin.js` and run the script from the `backend` directory.

---

## 👤 Author
- **Name:** Anubhav Chandra
- **GitHub:** https://github.com/Warrior-hub-999

---

## 📄 License
MIT
