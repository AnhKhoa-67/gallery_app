import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { Save, X } from 'lucide-react';

const EditPhoto = () => {
  const { id } = useParams();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPhoto = async () => {
      try {
        const response = await api.get(`/photos/${id}`);
        setTitle(response.data.title);
        setDescription(response.data.description || '');
      } catch (err) {
        console.error('Failed to fetch photo', err);
      } finally {
        setLoading(false);
      }
    };
    fetchPhoto();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setUpdating(true);
    try {
      await api.put(`/photos/${id}`, { title, description });
      navigate(`/photo/${id}`);
    } catch (err) {
      alert('Failed to update photo');
    } finally {
      setUpdating(false);
    }
  };

  if (loading) return <div className="loading-screen">Loading...</div>;

  return (
    <div className="edit-container">
      <div className="edit-card">
        <h2>Edit Photo Info</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
            />
          </div>
          <div className="edit-buttons">
            <button type="button" onClick={() => navigate(-1)} className="btn-cancel">
              <X size={18} /> Cancel
            </button>
            <button type="submit" className="btn-primary" disabled={updating}>
              <Save size={18} /> {updating ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditPhoto;
