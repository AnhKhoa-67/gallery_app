import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { ArrowLeft, Calendar, User, Trash2, Edit } from 'lucide-react';

const PhotoDetail = () => {
  const { id } = useParams();
  const [photo, setPhoto] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPhoto = async () => {
      try {
        const response = await api.get(`/photos/${id}`);
        setPhoto(response.data);
      } catch (err) {
        console.error('Failed to fetch photo detail', err);
      } finally {
        setLoading(false);
      }
    };
    fetchPhoto();
  }, [id]);

  const handleDelete = async () => {
    if (window.confirm('Delete this photo?')) {
      try {
        await api.delete(`/photos/${id}`);
        navigate('/');
      } catch (err) {
        alert('Failed to delete photo');
      }
    }
  };

  if (loading) return <div className="loading-screen">Loading photo details...</div>;
  if (!photo) return <div className="error-state">Photo not found</div>;

  return (
    <div className="detail-container">
      <Link to="/" className="back-link"><ArrowLeft size={18} /> <span>Back to Gallery</span></Link>
      
      <div className="detail-card">
        <div className="detail-img">
          <img src={`http://localhost:8000/uploads/${photo.image_url}`} alt={photo.title} />
        </div>
        <div className="detail-content">
          <div className="detail-header">
            <h1>{photo.title}</h1>
            <div className="detail-actions">
              <Link to={`/edit/${id}`} className="btn-secondary"><Edit size={16} /> Edit</Link>
              <button onClick={handleDelete} className="btn-danger"><Trash2 size={16} /> Delete</button>
            </div>
          </div>
          
          <div className="detail-meta">
            <span><Calendar size={16} /> {new Date(photo.uploaded_at).toLocaleDateString()}</span>
          </div>

          <div className="detail-description">
            <p>{photo.description || 'No description provided.'}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PhotoDetail;
