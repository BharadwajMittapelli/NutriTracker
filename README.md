# NutriTracker 🥑

NutriTracker is a modern, full-stack application designed to help users log their meals, track daily calories, monitor macro- and micronutrients, and get personalized food recommendations. The application utilizes a decoupled architecture, with a Python-based **FastAPI** backend and a **React (Vite) + Tailwind CSS** frontend.

---

## 🚀 Key Features

*   **🔒 Secure JWT Authentication**: Register and login securely. The app protects user data using hashed passwords (`bcrypt`) and issues JSON Web Tokens (JWT) for session management.
*   **📊 Interactive Progress Dashboard**: 
    *   **Calorie Ring**: A beautiful circular indicator showing calories consumed vs. your daily goal.
    *   **Macronutrient Breakdown**: Dedicated visual rings tracking Protein, Carbs, and Fats.
    *   **Activity Stats**: Track your daily streak, number of meals, and water intake.
*   **📸 AI Meal Scanner (Mocked)**: A futuristic scanner interface featuring:
    *   An animated camera viewfinder.
    *   Mocked object detection bounding boxes (94% confidence for detected meals like grilled chicken).
    *   Support for simulated camera capture and image upload.
*   **⚖️ Dynamic Portion Adjuster**: A slide-to-scale controller that recalculates macro- and micronutrient details in real time based on the estimated gram weight of the meal.
*   **🥣 Chronological Meal Log**: Review all meals logged throughout the day.
*   **💡 Smart Dietary Suggestions**: Context-aware recommendations (e.g., Greek yogurt, avocado toast) based on the remaining macronutrients needed to hit your daily goal.

---

## 🛠️ Tech Stack

### Backend
*   **Framework**: [FastAPI](https://fastapi.tiangolo.com/) (Python)
*   **Database & ORM**: SQLite with [SQLAlchemy](https://www.sqlalchemy.org/)
*   **Authentication**: JWT (JSON Web Tokens via `python-jose`), password hashing via `bcrypt`
*   **Data Validation**: [Pydantic](https://docs.pydantic.dev/)

### Frontend
*   **Framework**: [React 19](https://react.dev/)
*   **Build Tool**: [Vite 8](https://vite.dev/)
*   **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
*   **Routing**: [React Router DOM v7](https://reactrouter.com/)
*   **Icons**: [React Icons](https://react-icons.github.io/react-icons/)
*   **HTTP Client**: [Axios](https://axios-http.com/)

---

## 📂 Project Structure

```text
NutriTracker/
├── backend/                  # FastAPI backend
│   ├── routers/
│   │   └── users.py          # Registration & authentication endpoints
│   ├── auth.py               # Password hashing & JWT token operations
│   ├── database.py           # SQLite connection & database session creator
│   ├── main.py               # App entrypoint, CORS configuration & router registration
│   ├── models.py             # SQLAlchemy models (User database table)
│   ├── schemas.py            # Pydantic validation schemas
│   └── requirements.txt      # Python dependencies list
│
└── frontend/                 # React + Vite frontend
    ├── public/               # Static public assets
    ├── src/
    │   ├── assets/           # Dynamic assets (images, styling)
    │   ├── components/       # Reusable React components
    │   │   ├── Dashboard.jsx   # Main tracking dashboard
    │   │   ├── Login.jsx       # Login/Registration form
    │   │   ├── ProgressRing.jsx# SVG circular progress components
    │   │   ├── Scanner.jsx     # Camera interface mockup
    │   │   ├── ScanResults.jsx # Nutrition analyzer bottom sheet
    │   │   └── Suggestions.jsx # Macronutrient smart suggestions carousel
    │   ├── api.js            # Axios client setup with JWT interceptor
    │   ├── App.jsx           # Routing configuration
    │   ├── index.css         # Custom utility classes & Tailwind setup
    │   └── main.jsx          # DOM entry point
    ├── index.html            # HTML shell
    ├── vite.config.js        # Vite build configurations
    └── package.json          # Node dependencies and npm scripts
```

---

## ⚙️ Setup & Installation

### Prerequisites
*   [Python 3.8+](https://www.python.org/downloads/)
*   [Node.js (v18+)](https://nodejs.org/) & `npm`

---

### 1. Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Create and activate a Python virtual environment:
   *   **Windows**:
       ```powershell
       python -m venv venv
       .\venv\Scripts\activate
       ```
   *   **macOS/Linux**:
       ```bash
       python3 -m venv venv
       source venv/bin/activate
       ```

3. Install required packages:
   ```bash
   pip install -r requirements.txt
   ```

4. Start the FastAPI development server:
   ```bash
   uvicorn main:app --reload
   ```
   The backend API will be available at: **`http://localhost:8000`**  
   You can view the interactive Swagger API documentation at: **`http://localhost:8000/docs`**

---

### 2. Frontend Setup

1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   The frontend application will be running at: **`http://localhost:5173`**

---

## 🔌 API Endpoints Reference

### User Authentication Router (`/users`)

| Method | Endpoint | Description | Request Body | Auth Required |
| :--- | :--- | :--- | :--- | :--- |
| **POST** | `/users/register` | Registers a new user. | `UserCreate` (email, password) | No |
| **POST** | `/users/login` | Authenticates user & returns token. | `OAuth2PasswordRequestForm` (username, password) | No |

---

## 🔮 Future Roadmap

*   **Real Computer Vision Integration**: Integrate a cloud-based vision API (e.g., Google Cloud Vision or a custom CNN model) to analyze actual photos.
*   **Meal Database Expansion**: Save logged meals in a backend database relational model mapped directly to the User's ID.
*   **Dietary Goals Customization**: Allow users to update their personal goals (Calories, Protein, Carbs, Fat) from the settings page.
*   **Weight & Progress Analytics**: Implement interactive charts showing weight trends over time.

---

## 📄 License

This project is licensed under the MIT License.
