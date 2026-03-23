import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { Upload as UploadIcon, X, CheckCircle } from 'lucide-react';

const Upload = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Xử lý khi người dùng chọn file từ máy tính
  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      // FileReader dùng để tạo bản xem trước (preview) cho ảnh trước khi tải lên
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  // Hàm xử lý gửi Form tải ảnh
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      setError('Vui lòng chọn một tệp ảnh');
      return;
    }

    setLoading(true);
    setError('');

    // Sử dụng FormData để gửi dữ liệu bao gồm cả file ảnh (multipart/form-data)
    const formData = new FormData();
    formData.append('title', title);
    formData.append('description', description);
    formData.append('file', file);

    try {
      await api.post('/photos', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      // Sau khi tải lên thành công, quay về trang chủ
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.detail || 'Tải ảnh lên thất bại');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="upload-container">
      <div className="upload-card">
        <h2>Upload New Photo</h2>
        {error && <div className="error-msg">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="upload-zone">
            {preview ? (
              <div className="preview-container">
                <img src={preview} alt="Preview" />
                <button type="button" onClick={() => { setFile(null); setPreview(null); }} className="remove-preview">
                  <X size={16} />
                </button>
              </div>
            ) : (
              <label className="drop-zone">
                <UploadIcon size={32} />
                <span>Click or drag to upload image</span>
                <input type="file" onChange={handleFileChange} accept="image/*" hidden />
              </label>
            )}
          </div>

          <div className="form-group">
            <label>Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              placeholder="Summer Vacation"
            />
          </div>

          <div className="form-group">
            <label>Description (Optional)</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Tell us about this photo..."
              rows={3}
            />
          </div>

          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Uploading...' : (
              <>
                <CheckCircle size={18} />
                <span>Upload Photo</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Upload;
