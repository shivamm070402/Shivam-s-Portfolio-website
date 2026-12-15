from datetime import datetime
from pydantic import BaseModel, EmailStr, Field


class ProjectCreate(BaseModel):
    slug: str
    title: str
    summary: str
    category: str
    technologies: str
    featured: bool = False
    repository_url: str | None = None


class ProjectRead(ProjectCreate):
    id: int
    created_at: datetime


class PublicationCreate(BaseModel):
    slug: str
    title: str
    summary: str
    category: str
    featured: bool = False
    pdf_url: str | None = None


class PublicationRead(PublicationCreate):
    id: int
    created_at: datetime


class WriteupCreate(BaseModel):
    slug: str
    title: str
    summary: str
    category: str
    severity: str = "Medium"


class WriteupRead(WriteupCreate):
    id: int
    created_at: datetime


class ContactCreate(BaseModel):
    name: str = Field(min_length=2, max_length=120)
    email: EmailStr
    subject: str = Field(min_length=3, max_length=180)
    message: str = Field(min_length=10, max_length=5000)


class LoginRequest(BaseModel):
    email: EmailStr
    password: str
