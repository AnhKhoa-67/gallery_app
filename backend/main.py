# --- Cấu hình môi trường và Import ---
import os
import sys

# Đảm bảo thư mục backend nằm trong python path để các module có thể import lẫn nhau
backend_dir = os.path.dirname(os.path.abspath(__file__))
if backend_dir not in sys.path:
    sys.path.append(backend_dir)

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from database import engine, Base
from routes import auth_routes, photo_routes

# --- Khởi tạo Database ---
# Lệnh này sẽ tự động tạo các bảng trong SQLite nếu chúng chưa tồn tại
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Gallery App API")

# --- Cấu hình CORS ---
# Đây là nơi bạn cấu hình cho phép Frontend truy cập vào Backend.
# Nếu bạn đổi cổng (port) của Frontend, hãy cập nhật danh sách allow_origins ở đây.
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",  # Cổng mặc định của Vite
        "http://127.0.0.1:5173",
        "http://localhost:8000",
    ],
    allow_credentials=True,
    allow_methods=["*"], # Cho phép tất cả các phương thức (GET, POST, PUT, DELETE,...)
    allow_headers=["*"], # Cho phép tất cả các headers (Authorization, Content-Type,...)
)

# --- Cấu hình Thư mục Upload ---
# Nơi lưu trữ các file ảnh thực tế trên server
UPLOAD_DIR = "backend/uploads"
if not os.path.exists(UPLOAD_DIR):
    os.makedirs(UPLOAD_DIR)

# Gắn thư mục tĩnh để có thể truy cập ảnh qua URL (vd: http://localhost:8000/uploads/ten_anh.jpg)
app.mount("/uploads", StaticFiles(directory=UPLOAD_DIR), name="uploads")

# --- Đăng ký các Routes ---
app.include_router(auth_routes.router)  # Các API đăng ký, đăng nhập
app.include_router(photo_routes.router) # Các API quản lý ảnh (CRUD)

@app.get("/")
def read_root():
    return {"message": "Welcome to Gallery App API"}

# --- Chạy Server ---
if __name__ == "__main__":
    import uvicorn
    # Bạn có thể đổi port ở đây nếu cần (mặc định 8000)
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
