import os
from fastapi.testclient import TestClient
from app.db import Base, engine
from app.main import app
from app.seed import seed_database

client = TestClient(app)


def setup_module():
    Base.metadata.drop_all(bind=engine)
    Base.metadata.create_all(bind=engine)
    seed_database()


def test_health():
    response = client.get("/api/health")
    assert response.status_code == 200
    assert response.json()["status"] == "ok"


def test_projects_are_seeded():
    response = client.get("/api/projects")
    assert response.status_code == 200
    assert any(project["slug"] == "shivam-os" for project in response.json())


def test_contact_validation():
    response = client.post("/api/contact", json={
        "name": "A",
        "email": "not-an-email",
        "subject": "x",
        "message": "short",
    })
    assert response.status_code == 422


def test_admin_routes_fail_closed():
    os.environ.pop("ADMIN_TOKEN", None)
    response = client.post("/api/admin/projects", json={
        "slug": "test",
        "title": "Test",
        "summary": "Test summary",
        "category": "Test",
        "technologies": "Test",
    })
    assert response.status_code in {401, 503}
