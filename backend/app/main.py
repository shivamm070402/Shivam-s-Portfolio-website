import os
from fastapi import Depends, FastAPI, Header, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from app.db import Base, engine, get_db
from app.models import Project, Publication, Writeup, Research, Article, Bookmark, ContactMessage
from app.schemas import ProjectCreate, ProjectRead, PublicationCreate, PublicationRead, WriteupCreate, WriteupRead, ContactCreate, LoginRequest
from app.seed import seed_database

app = FastAPI(title="SHIVAM OS API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=os.getenv("CORS_ORIGINS", "http://localhost:5173,http://127.0.0.1:5173").split(","),
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "DELETE"],
    allow_headers=["Authorization", "Content-Type"],
)


@app.on_event("startup")
def startup() -> None:
    Base.metadata.create_all(bind=engine)
    seed_database()


def require_admin(authorization: str | None = Header(default=None)) -> None:
    # For first-run deployments, set ADMIN_TOKEN. Authentication is intentionally fail-closed.
    expected = os.getenv("ADMIN_TOKEN")
    if not expected:
        raise HTTPException(status_code=status.HTTP_503_SERVICE_UNAVAILABLE, detail="Admin access is not configured")
    if authorization != f"Bearer {expected}":
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid or missing bearer token")


@app.get("/api/health")
def health() -> dict:
    return {"status": "ok", "service": "shivam-os-api"}


@app.post("/api/auth/login")
def login(payload: LoginRequest) -> dict:
    expected_email = os.getenv("ADMIN_EMAIL", "admin@shivamos.local")
    expected_password = os.getenv("ADMIN_PASSWORD")
    if not expected_password or payload.email != expected_email or payload.password != expected_password:
        raise HTTPException(status_code=401, detail="Invalid credentials")
    token = os.getenv("ADMIN_TOKEN")
    if not token:
        raise HTTPException(status_code=503, detail="Admin token is not configured")
    return {"access_token": token, "token_type": "bearer"}


@app.post("/api/auth/logout")
def logout() -> dict:
    return {"status": "logged_out"}


@app.get("/api/projects")
def projects(featured: bool | None = None, db: Session = Depends(get_db)):
    query = db.query(Project)
    if featured is not None:
        query = query.filter(Project.featured == featured)
    return query.order_by(Project.created_at.desc()).all()


@app.get("/api/projects/{slug}")
def project_detail(slug: str, db: Session = Depends(get_db)):
    item = db.query(Project).filter(Project.slug == slug).first()
    if not item:
        raise HTTPException(status_code=404, detail="Project not found")
    return item


@app.post("/api/admin/projects", status_code=201)
def create_project(payload: ProjectCreate, _: None = Depends(require_admin), db: Session = Depends(get_db)):
    if db.query(Project).filter(Project.slug == payload.slug).first():
        raise HTTPException(status_code=409, detail="Project slug already exists")
    item = Project(**payload.model_dump())
    db.add(item)
    db.commit()
    db.refresh(item)
    return item


@app.get("/api/publications")
def publications(featured: bool | None = None, db: Session = Depends(get_db)):
    query = db.query(Publication)
    if featured is not None:
        query = query.filter(Publication.featured == featured)
    return query.order_by(Publication.created_at.desc()).all()


@app.get("/api/publications/{slug}")
def publication_detail(slug: str, db: Session = Depends(get_db)):
    item = db.query(Publication).filter(Publication.slug == slug).first()
    if not item:
        raise HTTPException(status_code=404, detail="Publication not found")
    return item


@app.post("/api/admin/publications", status_code=201)
def create_publication(payload: PublicationCreate, _: None = Depends(require_admin), db: Session = Depends(get_db)):
    item = Publication(**payload.model_dump())
    db.add(item)
    db.commit()
    db.refresh(item)
    return item


@app.get("/api/writeups")
def writeups(category: str | None = None, db: Session = Depends(get_db)):
    query = db.query(Writeup)
    if category:
        query = query.filter(Writeup.category.ilike(f"%{category}%"))
    return query.order_by(Writeup.created_at.desc()).all()


@app.get("/api/writeups/{slug}")
def writeup_detail(slug: str, db: Session = Depends(get_db)):
    item = db.query(Writeup).filter(Writeup.slug == slug).first()
    if not item:
        raise HTTPException(status_code=404, detail="Writeup not found")
    return item


@app.get("/api/research")
def research(db: Session = Depends(get_db)):
    return db.query(Research).order_by(Research.created_at.desc()).all()


@app.get("/api/research/{slug}")
def research_detail(slug: str, db: Session = Depends(get_db)):
    item = db.query(Research).filter(Research.slug == slug).first()
    if not item:
        raise HTTPException(status_code=404, detail="Research paper not found")
    return item


@app.get("/api/articles")
def articles(category: str | None = None, db: Session = Depends(get_db)):
    query = db.query(Article)
    if category:
        query = query.filter(Article.category.ilike(f"%{category}%"))
    return query.order_by(Article.created_at.desc()).all()


@app.get("/api/articles/{slug}")
def article_detail(slug: str, db: Session = Depends(get_db)):
    item = db.query(Article).filter(Article.slug == slug).first()
    if not item:
        raise HTTPException(status_code=404, detail="Article not found")
    return item


@app.get("/api/bookmarks")
def bookmarks(db: Session = Depends(get_db)):
    return db.query(Bookmark).order_by(Bookmark.created_at.desc()).all()


@app.post("/api/bookmarks", status_code=201)
def add_bookmark(item_type: str, item_id: int, db: Session = Depends(get_db)):
    if item_type not in {"project", "publication", "writeup", "research", "article"}:
        raise HTTPException(status_code=400, detail="Invalid bookmark type")
    existing = db.query(Bookmark).filter(Bookmark.item_type == item_type, Bookmark.item_id == item_id).first()
    if existing:
        raise HTTPException(status_code=409, detail="Bookmark already exists")
    item = Bookmark(item_type=item_type, item_id=item_id)
    db.add(item)
    db.commit()
    db.refresh(item)
    return item


@app.delete("/api/bookmarks/{item_id}", status_code=204)
def delete_bookmark(item_id: int, db: Session = Depends(get_db)):
    item = db.query(Bookmark).filter(Bookmark.id == item_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Bookmark not found")
    db.delete(item)
    db.commit()
    return None


@app.post("/api/contact", status_code=201)
def contact(payload: ContactCreate, db: Session = Depends(get_db)):
    item = ContactMessage(**payload.model_dump())
    db.add(item)
    db.commit()
    db.refresh(item)
    return {"status": "received", "reference": item.id}
