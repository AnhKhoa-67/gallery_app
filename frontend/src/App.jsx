import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import Gallery from './pages/Gallery';
import Login from './pages/Login';
import Register from './pages/Register';
import Upload from './pages/Upload';
import PhotoDetail from './pages/PhotoDetail';
import EditPhoto from './pages/EditPhoto';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="app-layout">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={
                <ProtectedRoute>
                  <Gallery />
                </ProtectedRoute>
              } />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/upload" element={
                <ProtectedRoute>
                  <Upload />
                </ProtectedRoute>
              } />
              <Route path="/photo/:id" element={
                <ProtectedRoute>
                  <PhotoDetail />
                </ProtectedRoute>
              } />
              <Route path="/edit/:id" element={
                <ProtectedRoute>
                  <EditPhoto />
                </ProtectedRoute>
              } />
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </main>
          <footer className="app-footer">
            <p>&copy; 2024 GalleryApp. Built with FastAPI & React.</p>
          </footer>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
