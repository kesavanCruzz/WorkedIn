# WorkedIn - Employee Rating & Verification Web App

WorkedIn is a simple full-stack talent registry and performance review application. It allows company HR representatives to submit ratings and feedback, while enabling employees to track their competency scores and maintain their open-to-work status.

---

## 🚀 Tech Stack

- **Frontend**: React, Vite, Tailwind CSS, Recharts (visual competency graphs), Lucide React (icons), React Hot Toast (notifications)
- **Backend**: Node.js, Express, JWT (authentication), Mongoose
- **Database**: MongoDB (with automatic in-memory fallback connection)

---

## 🛠️ Folder Structure

```
WorkedIn/
├── server/                 # Express Backend
│   ├── models/             # Mongoose Schemas (Worker, Company, Rating)
│   ├── routes/             # Route Handlers (auth, worker, hr, public)
│   ├── middleware/         # Auth verification
│   ├── seed.js             # Seeding database
│   └── index.js            # Server entry point
│
└── client/                 # React Vite Frontend
    ├── src/
    │   ├── pages/          # Landing, Login, Register, Explore, Profiles, Dashboards
    │   ├── components/     # Navbar, WorkerCard, FeedbackCard, StarRating
    │   ├── context/        # Authentication Global State
    │   └── services/       # Axios API wrapper client
    └── tailwind.config.js  # Style animations config
```

---

## ⚙️ Setup & Installation

### Step 1: Clone or Open the Directory
Open your terminal and navigate to the project directory:
```bash
cd d:/PROJECT/WorkVerify
```

### Step 2: Set Up and Run the Backend (Server)
1. Navigate to the `server` folder:
   ```bash
   cd server
   ```
2. Install backend node packages:
   ```bash
   npm install
   ```
3. Set up the backend `.env` variables (already created at [server/.env](file:///d:/PROJECT/WorkVerify/server/.env)):
   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/workverify
   JWT_SECRET=workverify123
   ```
4. Start the backend:
   ```bash
   npm run dev
   ```
   *Note: If local MongoDB is not running on port 27017, the server will launch a self-contained in-memory database server and auto-seed it with mock profiles. No external database install is strictly required for evaluation.*

### Step 3: Set Up and Run the Frontend (Client)
1. Open a new terminal tab and navigate to the `client` folder:
   ```bash
   cd ../client
   ```
2. Install frontend packages:
   ```bash
   npm install
   ```
3. Start the client:
   ```bash
   npm run dev
   ```
4. Open your browser to **[http://localhost:3000](http://localhost:3000)**.

---

## 🔑 Test Credentials (Pre-seeded)

Use these accounts to sign in and test the roles:

### 💼 HR Manager Account (Rate Employees)
- **Email**: `sarah@acme.com`
- **Password**: `hr12345`
- **Actions**: Search for "Bob Smith", rate his 6 competencies using sliders, select a recommendation status, add written feedback, and submit. Check your historical logs.

### 👷 Worker Account (Check Scores & Bio)
- **Email**: `alice@example.com`
- **Password**: `worker123`
- **Actions**: Review average competency progress bars, browse received reviews, edit skills list, write a bio, and toggle "Open to Work" status.

---

## 📡 API Routes

### Authentication
- `POST /api/auth/worker/register` - Register a worker profile
- `POST /api/auth/worker/login` - Login as a worker
- `POST /api/auth/hr/register` - Register an HR company profile
- `POST /api/auth/hr/login` - Login as an HR representative

### Public Data
- `GET /api/public/explore?search=xyz` - Fetch worker search index filtered by name or skills
- `GET /api/public/profile/:id` - Fetch public profile with reviews and average radar scores

### Worker Protected (Auth required)
- `GET /api/worker/dashboard` - Get logged-in worker's settings and feedback reviews
- `PUT /api/worker/update` - Update worker bio, skills array, and availability status

### HR Protected (Auth required)
- `POST /api/hr/rate/:workerId` - Submit rating feedback for an employee
- `GET /api/hr/search?name=xyz` - Search workers by name
- `GET /api/hr/ratings` - Get submission logs for the current HR account
