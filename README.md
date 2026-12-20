# Multi-Environment Ticket Management Application

## Overview

This project demonstrates a Dockerized ticket management application with separate Development and Production environments.

The application consists of:
- A React frontend served using Nginx.
- A Flask Development backend.
- A Flask Production backend.
- Two separate MongoDB databases to maintain environment isolation.
- Docker Compose to build and run all services together.

Users can view and create tickets in both environments. Tickets created in Development are stored separately from tickets created in Production.

## Architecture

| Service | Technology | Host Port | Purpose |
|---|---|---:|---|
| Frontend | React + Nginx | 3000 | User interface |
| Development Backend | Flask | 3001 | Development ticket API |
| Production Backend | Flask + Gunicorn | 3002 | Production ticket API |
| Development Database | MongoDB 7 | Internal 27017 | Development data |
| Production Database | MongoDB 7 | Internal 27017 | Production data |

## Project Structure

```text
MultienvApp/
├── backend/
│   ├── dev/
│   │   ├── app.py
│   │   ├── requirements.txt
│   │   ├── Dockerfile
│   │   ├── .dockerignore
│   │   └── templates/
│   └── prod/
│       ├── app.py
│       ├── requirements.txt
│       ├── Dockerfile
│       ├── .dockerignore
│       └── templates/
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   ├── Dockerfile
│   ├── nginx.conf
│   └── .dockerignore
├── submission/
│   └── submission-info.txt
├── screenshots/
├── docker-compose.yml
├── README.md
└── .gitignore
```

## Prerequisites

Install the following software:
- Docker Desktop
- Git

Make sure Docker Desktop is running before starting the application.

## Environment Configuration

Create the following environment files before starting the application.

**Development:** `backend/dev/.env`

```env
MONGO_URI=mongodb://dev-db:27017/dev_database
FLASK_DEBUG=true
```

**Production:** `backend/prod/.env`

```env
MONGO_URI=mongodb://prod-db:27017/prod_database
FLASK_DEBUG=false
```

These environment files are used to configure the MongoDB connection for each backend. They should not be committed to GitHub.

## Build and Run the Application

Open a terminal in the project root directory.

**1. Build all Docker images**

```bash
docker compose build
```

**2. Start all services**

```bash
docker compose up -d
```

**3. Check running containers**

```bash
docker compose ps
```

All five services should be running:
- frontend
- backend-dev
- backend-prod
- dev-db
- prod-db

**4. View application logs**

```bash
docker compose logs
```

**5. Stop all services**

```bash
docker compose down
```

## Application URLs

Once the containers are running, access the application using these URLs:

| Application | URL |
|---|---|
| Main Frontend | http://localhost:3000 |
| Development Environment | http://localhost:3000/dev |
| Production Environment | http://localhost:3000/prod |
| Development API | http://localhost:3001/api/tickets |
| Production API | http://localhost:3002/api/tickets |

## API Endpoints

Both backend environments provide the following ticket API:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tickets` | Retrieve tickets |
| POST | `/api/tickets` | Create a new ticket |

The frontend sends requests through Nginx:
- Development requests use `/api/dev/`.
- Production requests use `/api/prod/`.

Nginx forwards these requests to their respective backend services.

## Database Isolation

The application uses two independent MongoDB services and persistent Docker volumes:

- Development backend connects to `dev-db` and database `dev_database`.
- Production backend connects to `prod-db` and database `prod_database`.

This ensures that tickets created in one environment are not visible in the other environment.

## Verification and Testing

The following checks were performed:

- All five Docker services started successfully.
- Development and Production MongoDB containers reached healthy status.
- Development API was tested on port 3001.
- Production API was tested on port 3002.
- Tickets were created and displayed in the Development environment.
- Tickets were created and displayed in the Production environment.
- Development and Production ticket data remained isolated.

## Technologies Used

- React
- JavaScript
- Python
- Flask
- Gunicorn
- MongoDB
- Docker
- Docker Compose
- Nginx
- Axios

## Submission

**GitHub Repository:**  
https://github.com/pratikshamore7855-rgb/MultienvApp

**Screenshots:** See the `Output/` directory for deployment and application evidence.
