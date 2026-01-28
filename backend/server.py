from fastapi import FastAPI, APIRouter, HTTPException, Depends, UploadFile, File, Form
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone, timedelta
from passlib.context import CryptContext
import jwt
import base64


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Password hashing
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
security = HTTPBearer()

# JWT settings
SECRET_KEY = os.environ.get('JWT_SECRET', 'your-secret-key-change-in-production')
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 1440

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Models
class AppointmentCreate(BaseModel):
    name: str
    phone: str
    email: Optional[EmailStr] = None
    service: str
    date: str
    time: str
    message: Optional[str] = None

class Appointment(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    phone: str
    email: Optional[str] = None
    service: str
    date: str
    time: str
    message: Optional[str] = None
    status: str = "pending"
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class ContactMessageCreate(BaseModel):
    name: str
    phone: str
    email: Optional[EmailStr] = None
    message: str

class ContactMessage(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    phone: str
    email: Optional[str] = None
    message: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class GalleryImage(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    category: str  # 'salon' or 'academy'
    image_url: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class GalleryImageCreate(BaseModel):
    title: str
    category: str
    image_url: str

class Certificate(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    description: str
    image_url: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class CertificateCreate(BaseModel):
    title: str
    description: str
    image_url: str

class AdminLogin(BaseModel):
    username: str
    password: str

class AdminUser(BaseModel):
    username: str
    password_hash: str

class Token(BaseModel):
    access_token: str
    token_type: str

class AppointmentStatusUpdate(BaseModel):
    status: str

class GoogleReview(BaseModel):
    author_name: str
    rating: int
    text: str
    time: str


# Helper functions
def verify_password(plain_password, hashed_password):
    return pwd_context.verify(plain_password, hashed_password)

def get_password_hash(password):
    return pwd_context.hash(password)

def create_access_token(data: dict):
    to_encode = data.copy()
    expire = datetime.now(timezone.utc) + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

async def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)):
    try:
        token = credentials.credentials
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        username: str = payload.get("sub")
        if username is None:
            raise HTTPException(status_code=401, detail="Invalid authentication credentials")
        return username
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token has expired")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Invalid token")


# Initialize admin user on startup
async def init_admin():
    admin = await db.admin_users.find_one({"username": "admin"})
    if not admin:
        admin_user = {
            "username": "admin",
            "password_hash": get_password_hash("admin123")
        }
        await db.admin_users.insert_one(admin_user)
        logger.info("Default admin user created: username=admin, password=admin123")


# Routes
@api_router.get("/")
async def root():
    return {"message": "IIHM BY MANAN API"}

# Appointment routes
@api_router.post("/appointments", response_model=Appointment)
async def create_appointment(appointment: AppointmentCreate):
    appointment_obj = Appointment(**appointment.model_dump())
    doc = appointment_obj.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.appointments.insert_one(doc)
    
    # Here you would send email/WhatsApp notification
    # For now, just log it
    logger.info(f"New appointment: {appointment_obj.name} - {appointment_obj.service} on {appointment_obj.date} at {appointment_obj.time}")
    
    return appointment_obj

@api_router.get("/appointments", response_model=List[Appointment])
async def get_appointments(username: str = Depends(get_current_user)):
    appointments = await db.appointments.find({}, {"_id": 0}).sort("created_at", -1).to_list(1000)
    for appt in appointments:
        if isinstance(appt['created_at'], str):
            appt['created_at'] = datetime.fromisoformat(appt['created_at'])
    return appointments

@api_router.patch("/appointments/{appointment_id}", response_model=Appointment)
async def update_appointment_status(appointment_id: str, status_update: AppointmentStatusUpdate, username: str = Depends(get_current_user)):
    result = await db.appointments.find_one_and_update(
        {"id": appointment_id},
        {"$set": {"status": status_update.status}},
        return_document=True
    )
    if not result:
        raise HTTPException(status_code=404, detail="Appointment not found")
    
    result.pop('_id', None)
    if isinstance(result['created_at'], str):
        result['created_at'] = datetime.fromisoformat(result['created_at'])
    return Appointment(**result)

@api_router.delete("/appointments/{appointment_id}")
async def delete_appointment(appointment_id: str, username: str = Depends(get_current_user)):
    result = await db.appointments.delete_one({"id": appointment_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Appointment not found")
    return {"message": "Appointment deleted"}

# Contact routes
@api_router.post("/contact", response_model=ContactMessage)
async def create_contact_message(message: ContactMessageCreate):
    contact_obj = ContactMessage(**message.model_dump())
    doc = contact_obj.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.contact_messages.insert_one(doc)
    
    logger.info(f"New contact message from: {contact_obj.name}")
    return contact_obj

@api_router.get("/contact", response_model=List[ContactMessage])
async def get_contact_messages(username: str = Depends(get_current_user)):
    messages = await db.contact_messages.find({}, {"_id": 0}).sort("created_at", -1).to_list(1000)
    for msg in messages:
        if isinstance(msg['created_at'], str):
            msg['created_at'] = datetime.fromisoformat(msg['created_at'])
    return messages

# Gallery routes
@api_router.post("/gallery", response_model=GalleryImage)
async def create_gallery_image(image: GalleryImageCreate, username: str = Depends(get_current_user)):
    gallery_obj = GalleryImage(**image.model_dump())
    doc = gallery_obj.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.gallery_images.insert_one(doc)
    return gallery_obj

@api_router.get("/gallery", response_model=List[GalleryImage])
async def get_gallery_images(category: Optional[str] = None):
    query = {"category": category} if category else {}
    images = await db.gallery_images.find(query, {"_id": 0}).sort("created_at", -1).to_list(1000)
    for img in images:
        if isinstance(img['created_at'], str):
            img['created_at'] = datetime.fromisoformat(img['created_at'])
    return images

@api_router.delete("/gallery/{image_id}")
async def delete_gallery_image(image_id: str, username: str = Depends(get_current_user)):
    result = await db.gallery_images.delete_one({"id": image_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Image not found")
    return {"message": "Image deleted"}

# Certificate routes
@api_router.post("/certificates", response_model=Certificate)
async def create_certificate(cert: CertificateCreate, username: str = Depends(get_current_user)):
    cert_obj = Certificate(**cert.model_dump())
    doc = cert_obj.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.certificates.insert_one(doc)
    return cert_obj

@api_router.get("/certificates", response_model=List[Certificate])
async def get_certificates():
    certs = await db.certificates.find({}, {"_id": 0}).sort("created_at", -1).to_list(1000)
    for cert in certs:
        if isinstance(cert['created_at'], str):
            cert['created_at'] = datetime.fromisoformat(cert['created_at'])
    return certs

@api_router.delete("/certificates/{cert_id}")
async def delete_certificate(cert_id: str, username: str = Depends(get_current_user)):
    result = await db.certificates.delete_one({"id": cert_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Certificate not found")
    return {"message": "Certificate deleted"}

# Admin auth routes
@api_router.post("/admin/login", response_model=Token)
async def admin_login(login: AdminLogin):
    admin = await db.admin_users.find_one({"username": login.username})
    if not admin or not verify_password(login.password, admin['password_hash']):
        raise HTTPException(status_code=401, detail="Incorrect username or password")
    
    access_token = create_access_token(data={"sub": login.username})
    return {"access_token": access_token, "token_type": "bearer"}

@api_router.get("/admin/verify")
async def verify_admin(username: str = Depends(get_current_user)):
    return {"username": username}

# Google Reviews (placeholder for now)
@api_router.get("/reviews", response_model=List[GoogleReview])
async def get_reviews():
    # Placeholder - in production, integrate with Google Places API
    return [
        {
            "author_name": "Priya Sharma",
            "rating": 5,
            "text": "Excellent service! The staff is very professional and the ambiance is great.",
            "time": "2 weeks ago"
        },
        {
            "author_name": "Rahul Verma",
            "rating": 5,
            "text": "Best salon in the area. Highly recommend their bridal makeup services!",
            "time": "1 month ago"
        },
        {
            "author_name": "Sneha Patel",
            "rating": 5,
            "text": "The academy training is top-notch. Great learning experience!",
            "time": "3 weeks ago"
        }
    ]


# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("startup")
async def startup():
    await init_admin()

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()