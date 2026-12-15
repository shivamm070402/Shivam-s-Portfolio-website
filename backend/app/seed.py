from app.db import SessionLocal
from app.models import Project, Publication, Research, Writeup, Article, User


def seed_database() -> None:
    db = SessionLocal()
    try:
        if db.query(Project).first():
            return
        db.add_all([
            Project(slug="secure-api-platform", title="Secure API Platform", summary="Production-oriented REST API with authentication, validation and database migrations.", category="Backend", technologies="FastAPI, PostgreSQL, JWT", featured=True),
            Project(slug="shivam-os", title="SHIVAM OS", summary="A Windows 11-inspired interactive portfolio desktop.", category="Full-Stack", technologies="React, TypeScript, FastAPI", featured=True),
            Project(slug="api-security-lab", title="API Security Lab", summary="Hands-on lab for identifying authorization and injection weaknesses.", category="Cybersecurity", technologies="OWASP API, Python", featured=False),
        ])
        db.add_all([
            Publication(slug="api-security-field-notes", title="API Security Field Notes", summary="A practical collection of API security testing observations.", category="Cybersecurity", featured=True),
            Publication(slug="system-design-notes", title="System Design Notes", summary="Architecture patterns, tradeoffs and reliability considerations.", category="System Design", featured=False),
        ])
        db.add_all([
            Writeup(slug="broken-object-level-authorization", title="Broken Object Level Authorization", summary="How to identify and safely document BOLA vulnerabilities.", category="API Security", severity="High"),
            Writeup(slug="jwt-implementation-review", title="JWT Implementation Review", summary="A security-focused checklist for reviewing token workflows.", category="Application Security", severity="Medium"),
        ])
        db.add_all([
            Research(slug="secure-rest-api-architecture", title="Secure REST API Architecture", abstract="A review of authentication, authorization and input validation patterns for maintainable APIs.", authors="Shivam Mohite"),
            Article(slug="writing-safe-bug-reports", title="Writing Safe and Useful Bug Reports", summary="A concise guide to reproducible, evidence-based security reporting.", category="Technical Writing"),
        ])
        db.add(User(email="admin@shivamos.local", password_hash="change-me", is_admin=True))
        db.commit()
    finally:
        db.close()
