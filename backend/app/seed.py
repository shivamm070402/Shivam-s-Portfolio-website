from app.db import SessionLocal
from app.models import Project, Publication, Research, Writeup, Article, User


def seed_database() -> None:
    db = SessionLocal()
    try:
        if db.query(Project).first():
            return
        db.add_all([
            Project(slug="amazon-web-scrapping-analysis", title="Amazon Web Scrapping Analysis", summary="Amazon product scraping and analytics project.", category="Data Analytics", technologies="Python, Pandas, Streamlit", featured=True, repository_url="https://github.com/shivamm070402/Amazon-Web-Scrapping-Analysis"),
            Project(slug="job-listing-analyzer", title="Automated Job Listing Scraper & Skills Analyzer", summary="Job listing collection, deduplication, skill analysis and dashboard reporting.", category="Web Scraping", technologies="Python, Arbeitnow API, Pandas, SQLite, Streamlit", featured=True, repository_url="https://github.com/shivamm070402/Automated-Job-Listing-Scraper-Skills-Analyzer-"),
            Project(slug="rfm-segmentation", title="Customer Analytics & RFM Segmentation", summary="Customer segmentation and churn analysis using RFM metrics.", category="Data Analytics", technologies="Python, Pandas, Power BI", featured=True, repository_url="https://github.com/shivamm070402/Customer-Analytics-RFM-Segmentation-Dashboard"),
            Project(slug="shivam-os", title="SHIVAM OS", summary="A Windows 11-inspired interactive portfolio desktop.", category="Full-Stack", technologies="React, TypeScript, FastAPI", featured=True, repository_url="https://github.com/shivamm070402/Shivam-s-Portfolio-website"),
            Project(slug="overthewire-writeups", title="OverTheWire Wargames Writeups", summary="Linux, networking, permissions and cryptography CTF writeups.", category="Cybersecurity", technologies="Linux, CTF, Networking", featured=False, repository_url="https://github.com/shivamm070402/OvertheWire-Wargames-Writeups"),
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
