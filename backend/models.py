from sqlalchemy import Column, Integer, String, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from datetime import datetime
from database import Base

# Model Người dùng (User)
class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True)
    email = Column(String, unique=True, index=True)
    password = Column(String) # Mật khẩu đã được hash bằng bcrypt

    # Quan hệ 1-N: Một người dùng có nhiều ảnh
    photos = relationship("Photo", back_populates="owner")

# Model Ảnh (Photo)
class Photo(Base):
    __tablename__ = "photos"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String)       # Tiêu đề ảnh
    description = Column(String) # Mô tả ảnh
    image_url = Column(String)   # Tên file ảnh lưu trong thư mục uploads
    uploaded_at = Column(DateTime, default=datetime.utcnow) # Thời gian tải lên
    user_id = Column(Integer, ForeignKey("users.id"))       # ID của người sở hữu ảnh

    # Liên kết ngược lại với Model User
    owner = relationship("User", back_populates="photos")
