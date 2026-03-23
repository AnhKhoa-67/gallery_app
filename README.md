# Gallery App

A complete fullstack image gallery application built with FastAPI and React.

## Features
- **Authentication**: Secure JWT-based login and registration.
- **Image Management**: Upload, view, search, edit, and delete photos.
- **Security**: Users can only access and manage their own photos.
- **Premium UI**: Modern dark-themed design with glassmorphism and smooth animations.

## Tech Stack
- **Backend**: FastAPI (Python), SQLAlchemy, SQLite, JWT.
- **Frontend**: React (Vite), Axios, React Router, Lucide Icons.

---

## 🚀 How to Run

### 1. Backend Setup
```bash
cd backend
# Create a virtual environment (optional but recommended)
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run the server
python main.py
```
The API will be available at `http://localhost:8000`.

### 2. Frontend Setup
```bash
cd frontend
# Install dependencies
npm install

# Run the development server
npm run dev
```
The application will be available at `http://localhost:5173`.

---

## 📂 Project Structure

```
gallery_app/
├── backend/
│   ├── models/        # SQLAlchemy database models
│   ├── routes/        # FastAPI API endpoints
│   ├── schemas/       # Pydantic data validation
│   ├── services/      # Business logic (Auth, etc.)
│   ├── uploads/       # Directory for stored images
│   ├── database.py    # Database connection setup
│   ├── main.py        # App entry point
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── api/       # Axios API client
│   │   ├── components/# Reusable UI components
│   │   ├── context/   # Auth state management
│   │   ├── pages/     # Main page components
│   │   ├── App.jsx    # Component routing
│   │   └── index.css  # Global styles (Premium UI)
│   └── package.json
└── Gallery_app.txt    # Project requirements
```

## API Usage Examples

### 🔐 Auth
- `POST /auth/register`: Create a new account.
- `POST /auth/login`: Get a JWT token.

### 🖼️ Photos (Requires JWT Header)
- `GET /photos`: List current user's photos.
- `POST /photos`: Upload a new photo (form-data).
- `GET /photos/{id}`: Get photo details.
- `PUT /photos/{id}`: Update photo title/description.
- `DELETE /photos/{id}`: Delete a photo.
