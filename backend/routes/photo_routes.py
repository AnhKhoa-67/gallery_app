import os
import uuid
from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Form, status
from sqlalchemy.orm import Session
from database import get_db
import models, schemas
from services.auth_service import get_current_user

router = APIRouter(prefix="/photos", tags=["photos"])

UPLOAD_DIR = "backend/uploads"
if not os.path.exists(UPLOAD_DIR):
    os.makedirs(UPLOAD_DIR)

# Định nghĩa các loại định dạng ảnh cho phép
ALLOWED_EXTENSIONS = {"png", "jpg", "jpeg", "webp"}

def allowed_file(filename):
    return "." in filename and filename.rsplit(".", 1)[1].lower() in ALLOWED_EXTENSIONS

# --- API Tải ảnh lên ---
@router.post("", response_model=schemas.PhotoResponse)
async def upload_photo(
    title: str = Form(...),
    description: Optional[str] = Form(None),
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    # Kiểm tra định dạng file
    if not allowed_file(file.filename):
        raise HTTPException(status_code=400, detail="Định dạng file không được hỗ trợ")
    
    # Check file size (e.g., 5MB limit)
    # Note: For production, you might want to use a more robust way to check size before reading
    
    file_ext = file.filename.rsplit(".", 1)[1].lower()
    filename = f"{uuid.uuid4()}.{file_ext}"
    file_path = os.path.join(UPLOAD_DIR, filename)
    
    with open(file_path, "wb") as buffer:
        content = await file.read()
        buffer.write(content)
    
    # Store relative path or full URL. For simplicity, we'll store the filename and build URL later
    new_photo = models.Photo(
        title=title,
        description=description,
        image_url=filename,
        user_id=current_user.id
    )
    db.add(new_photo)
    db.commit()
    db.refresh(new_photo)
    return new_photo

@router.get("", response_model=List[schemas.PhotoResponse])
def list_photos(
    search: Optional[str] = None,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    query = db.query(models.Photo).filter(models.Photo.user_id == current_user.id)
    if search:
        query = query.filter(models.Photo.title.contains(search))
    return query.all()

@router.get("/{photo_id}", response_model=schemas.PhotoResponse)
def get_photo(
    photo_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    photo = db.query(models.Photo).filter(
        models.Photo.id == photo_id,
        models.Photo.user_id == current_user.id
    ).first()
    if not photo:
        raise HTTPException(status_code=404, detail="Photo not found")
    return photo

@router.put("/{photo_id}", response_model=schemas.PhotoResponse)
def update_photo(
    photo_id: int,
    photo_update: schemas.PhotoUpdate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    photo = db.query(models.Photo).filter(
        models.Photo.id == photo_id,
        models.Photo.user_id == current_user.id
    ).first()
    if not photo:
        raise HTTPException(status_code=404, detail="Photo not found")
    
    photo.title = photo_update.title
    photo.description = photo_update.description
    db.commit()
    db.refresh(photo)
    return photo

@router.delete("/{photo_id}")
def delete_photo(
    photo_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    photo = db.query(models.Photo).filter(
        models.Photo.id == photo_id,
        models.Photo.user_id == current_user.id
    ).first()
    if not photo:
        raise HTTPException(status_code=404, detail="Photo not found")
    
    # Delete file from disk
    file_path = os.path.join(UPLOAD_DIR, photo.image_url)
    if os.path.exists(file_path):
        os.remove(file_path)
    
    db.delete(photo)
    db.commit()
    return {"message": "Photo deleted successfully"}
