# SHIVAM OS

SHIVAM OS is an interactive Windows 11-inspired portfolio and desktop experience for Shivam Mohite.

## Current implementation

- React 19 + TypeScript + Vite
- Tailwind CSS 4 design tokens
- TanStack Query
- Windows 11-style desktop shell
- Desktop icons, taskbar, Start menu, search, quick settings and context menu
- Draggable, minimizable, maximizable and closable application windows
- Responsive mobile application-launcher layout
- Initial My PC, Project Stream, Resume, Terminal, Browser, Skills, Research and Contact applications
- Resume PDF and direct links to Shivam Mohite's public GitHub repositories

## Run locally

```powershell
cd frontend
npm install
npm run dev
```

## Validation

```powershell
npm run test
npm run build
npm run lint
```

## Backend

```powershell
docker compose up --build
```

The API will be available through Nginx at `http://localhost/api/`, with interactive OpenAPI documentation at `http://localhost:8000/docs` when running outside Docker.

Set strong values for `POSTGRES_PASSWORD`, `ADMIN_PASSWORD` and `ADMIN_TOKEN` before deployment.
