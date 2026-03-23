import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { Search, Eye, Edit2, Trash2, CameraOff } from 'lucide-react';

const Gallery = () => {
  const [photos, setPhotos] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  // Hàm gọi API để lấy danh sách ảnh từ server
  const fetchPhotos = async () => {
    setLoading(true);
    try {
      // Nếu có từ khóa tìm kiếm, gửi kèm query parameter ?search=...
      const response = await api.get(`/photos${search ? `?search=${search}` : ''}`);
      setPhotos(response.data);
    } catch (err) {
      console.error('Lỗi khi tải danh sách ảnh:', err);
    } finally {
      setLoading(false);
    }
  };

  // Tự động gọi lại fetchPhotos khi từ khóa tìm kiếm thay đổi (có độ trễ 500ms để tránh gọi API quá nhiều)
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchPhotos();
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [search]);

  // Hàm xử lý Xóa ảnh
  const handleDelete = async (id) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa ảnh này không?')) {
      try {
        await api.delete(`/photos/${id}`);
        // Cập nhật lại danh sách hiển thị sau khi xóa thành công
        setPhotos(photos.filter(p => p.id !== id));
      } catch (err) {
        alert('Không thể xóa ảnh');
      }
    }
  };

  return (
    <div className="gallery-container">
      <div className="gallery-header">
        <h1>My Gallery</h1>
        <div className="search-bar">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search by title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {loading ? (
        <div className="loading-grid">
          {[...Array(6)].map((_, i) => <div key={i} className="skeleton-card"></div>)}
        </div>
      ) : photos.length > 0 ? (
        <div className="photo-grid">
          {photos.map((photo) => (
            <div key={photo.id} className="photo-card">
              <div className="photo-img-wrapper">
                {/* Đường dẫn ảnh: Backend URL + /uploads/ + tên file */}
                <img src={`http://localhost:8000/uploads/${photo.image_url}`} alt={photo.title} />
                <div className="photo-overlay">
                  <Link to={`/photo/${photo.id}`} className="action-btn view"><Eye size={18} /></Link>
                  <Link to={`/edit/${photo.id}`} className="action-btn edit"><Edit2 size={18} /></Link>
                  <button onClick={() => handleDelete(photo.id)} className="action-btn delete"><Trash2 size={18} /></button>
                </div>
              </div>
              <div className="photo-info">
                <h3>{photo.title}</h3>
                <p>{new Date(photo.uploaded_at).toLocaleDateString()}</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <CameraOff size={48} />
          <h3>No photos found</h3>
          <p>Try searching for something else or upload a new photo.</p>
          <Link to="/upload" className="btn-primary">Upload Now</Link>
        </div>
      )}
    </div>
  );
};

export default Gallery;
