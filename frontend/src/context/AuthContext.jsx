import React, { createContext, useState, useEffect, useContext } from 'react';
import api from '../api/axios';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Kiểm tra xem người dùng đã đăng nhập chưa khi ứng dụng khởi chạy
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      // Nếu có token trong localStorage, coi như đã đăng nhập
      // Trong ứng dụng thực tế, bạn nên gọi API để xác thực token này
      setUser({ token }); 
    }
    setLoading(false);
  }, []);

  // Hàm xử lý Đăng nhập
  const login = async (username, password) => {
    // Sử dụng FormData vì Backend FastAPI OAuth2 sử dụng form-data (mặc định)
    const formData = new FormData();
    formData.append('username', username);
    formData.append('password', password);
    
    const response = await api.post('/auth/login', formData);
    const { access_token } = response.data;
    
    // Lưu token vào localStorage để duy trì phiên đăng nhập sau khi load lại trang
    localStorage.setItem('token', access_token);
    setUser({ token: access_token });
    return response.data;
  };

  // Hàm xử lý Đăng xuất
  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
