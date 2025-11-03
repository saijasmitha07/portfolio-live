from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class ContactMessage(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    subject: str
    message: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    status: str = "new"  # new, read, archived

class ContactMessageCreate(BaseModel):
    name: str
    email: EmailStr
    subject: str
    message: str

class Project(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    description: str
    technologies: List[str]
    category: str  # web, mobile, ml, etc.
    startDate: str
    endDate: Optional[str] = None
    status: str  # completed, ongoing
    features: List[str]
    github: Optional[str] = None
    demo: Optional[str] = None

class Skill(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    category: str  # programming, web, database, tools, soft-skills
    proficiency: int  # 1-100

# Routes
@api_router.get("/")
async def root():
    return {"message": "Portfolio API is running"}

# Contact form endpoints
@api_router.post("/contact", response_model=ContactMessage)
async def create_contact_message(input: ContactMessageCreate):
    contact_dict = input.model_dump()
    contact_obj = ContactMessage(**contact_dict)
    
    # Convert to dict and serialize datetime to ISO string for MongoDB
    doc = contact_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    _ = await db.contact_messages.insert_one(doc)
    return contact_obj

@api_router.get("/contact", response_model=List[ContactMessage])
async def get_contact_messages():
    messages = await db.contact_messages.find({}, {"_id": 0}).to_list(1000)
    
    for msg in messages:
        if isinstance(msg['timestamp'], str):
            msg['timestamp'] = datetime.fromisoformat(msg['timestamp'])
    
    return messages

# Projects endpoints
@api_router.get("/projects", response_model=List[Project])
async def get_projects(category: Optional[str] = None):
    query = {} if not category else {"category": category}
    projects = await db.projects.find(query, {"_id": 0}).to_list(1000)
    return projects

@api_router.get("/projects/{project_id}", response_model=Project)
async def get_project(project_id: str):
    project = await db.projects.find_one({"id": project_id}, {"_id": 0})
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    return project

# Skills endpoints
@api_router.get("/skills", response_model=List[Skill])
async def get_skills(category: Optional[str] = None):
    query = {} if not category else {"category": category}
    skills = await db.skills.find(query, {"_id": 0}).to_list(1000)
    return skills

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

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()

@app.on_event("startup")
async def seed_database():
    # Seed projects if empty
    project_count = await db.projects.count_documents({})
    if project_count == 0:
        projects = [
            {
                "id": str(uuid.uuid4()),
                "title": "Nutrient Intake Assessment Platform",
                "description": "A comprehensive web application designed for patients to receive personalized dietary recommendations based on their nutrient intake patterns. The platform features an intuitive interface for tracking meals and generating customized nutrition plans.",
                "technologies": ["React.js", "Node.js", "MongoDB", "Express.js"],
                "category": "web",
                "startDate": "2024",
                "endDate": "Present",
                "status": "ongoing",
                "features": [
                    "Personalized dietary recommendations",
                    "Nutrient intake tracking",
                    "User-friendly interface",
                    "Real-time data processing"
                ],
                "github": None,
                "demo": None
            },
            {
                "id": str(uuid.uuid4()),
                "title": "E-Commerce Accessories Platform",
                "description": "A fully functional e-commerce website specializing in accessories. Features include advanced product filtering, secure payment integration, user authentication, and a responsive design optimized for all devices.",
                "technologies": ["React.js", "Node.js", "MongoDB", "Payment Gateway"],
                "category": "web",
                "startDate": "2025",
                "endDate": "Present",
                "status": "ongoing",
                "features": [
                    "Product filtering and search",
                    "Secure payment integration",
                    "User authentication",
                    "Shopping cart functionality",
                    "Responsive design"
                ],
                "github": None,
                "demo": None
            }
        ]
        await db.projects.insert_many(projects)
    
    # Seed skills if empty
    skill_count = await db.skills.count_documents({})
    if skill_count == 0:
        skills = [
            {"id": str(uuid.uuid4()), "name": "Python", "category": "programming", "proficiency": 85},
            {"id": str(uuid.uuid4()), "name": "Java", "category": "programming", "proficiency": 75},
            {"id": str(uuid.uuid4()), "name": "HTML", "category": "web", "proficiency": 90},
            {"id": str(uuid.uuid4()), "name": "CSS", "category": "web", "proficiency": 85},
            {"id": str(uuid.uuid4()), "name": "React.js", "category": "web", "proficiency": 80},
            {"id": str(uuid.uuid4()), "name": "Node.js", "category": "web", "proficiency": 75},
            {"id": str(uuid.uuid4()), "name": "MySQL", "category": "database", "proficiency": 80},
            {"id": str(uuid.uuid4()), "name": "MongoDB", "category": "database", "proficiency": 80},
            {"id": str(uuid.uuid4()), "name": "Data Structures & Algorithms", "category": "programming", "proficiency": 85},
            {"id": str(uuid.uuid4()), "name": "Machine Learning", "category": "ai", "proficiency": 60},
            {"id": str(uuid.uuid4()), "name": "Microsoft Excel", "category": "tools", "proficiency": 85},
            {"id": str(uuid.uuid4()), "name": "Communication", "category": "soft-skills", "proficiency": 90},
            {"id": str(uuid.uuid4()), "name": "Problem Solving", "category": "soft-skills", "proficiency": 90},
            {"id": str(uuid.uuid4()), "name": "Time Management", "category": "soft-skills", "proficiency": 85}
        ]
        await db.skills.insert_many(skills)