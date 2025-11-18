# Assignment Management System

## Prerequisites
- Docker Desktop installed
- At least 4GB RAM
- Ports 3000, 5000, and 5432 available

## Setup Instructions

1. Extract the ZIP file
2. Open terminal/PowerShell in the project folder
3. Make sure Docker Desktop is running
4. Run the following command:
```bash
docker-compose up --build
```

5. Wait 5-10 minutes for first build
6. Access the application:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## Stopping the Application

Press `CTRL+C` in terminal, then run:
```bash
docker-compose down
```

## Project Structure
- `/backend` - Python FastAPI backend
- `/frontend` - React frontend
- `docker-compose.yml` - Docker configuration