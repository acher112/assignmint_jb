.PHONY: help build up down logs clean restart ps shell-backend shell-frontend logs-backend logs-frontend

help:
	@echo "╔════════════════════════════════════════════════════════════╗"
	@echo "║        Task Management Application - Docker Commands       ║"
	@echo "╚════════════════════════════════════════════════════════════╝"
	@echo ""
	@echo "📋 Available Commands:"
	@echo ""
	@echo "  🏗️  BUILD COMMANDS:"
	@echo "    make build              - Build Docker images"
	@echo "    make build-prod         - Build production images"
	@echo ""
	@echo "  🚀 START/STOP COMMANDS:"
	@echo "    make up                 - Start all containers"
	@echo "    make down               - Stop all containers"
	@echo "    make restart            - Restart all containers"
	@echo ""
	@echo "  📊 MONITORING COMMANDS:"
	@echo "    make logs               - View all logs (follow mode)"
	@echo "    make logs-backend       - View backend logs"
	@echo "    make logs-frontend      - View frontend logs"
	@echo "    make ps                 - Show running containers"
	@echo ""
	@echo "  🔧 DEVELOPMENT COMMANDS:"
	@echo "    make dev                - Start dev environment with hot reload"
	@echo "    make shell-backend      - Open backend container shell"
	@echo "    make shell-frontend     - Open frontend container shell"
	@echo ""
	@echo "  🧹 CLEANUP COMMANDS:"
	@echo "    make clean              - Remove containers and images"
	@echo "    make clean-volumes      - Remove containers, images, and volumes"
	@echo ""
	@echo "  ℹ️  ACCESS POINTS:"
	@echo "    Frontend:  http://localhost:3000"
	@echo "    Backend:   http://localhost:5000"
	@echo "    API Docs:  http://localhost:5000/docs"
	@echo ""

build:
	@echo "🏗️  Building Docker images..."
	docker-compose build

build-prod:
	@echo "🏗️  Building production images..."
	docker-compose build --no-cache

up:
	@echo "🚀 Starting containers..."
	docker-compose up -d
	@echo ""
	@echo "✅ Containers started successfully!"
	@echo ""
	@echo "📍 Access Points:"
	@echo "   Frontend:  http://localhost:3000"
	@echo "   Backend:   http://localhost:5000"
	@echo "   API Docs:  http://localhost:5000/docs"
	@echo ""

down:
	@echo "🛑 Stopping containers..."
	docker-compose down
	@echo "✅ Containers stopped"

restart:
	@echo "🔄 Restarting containers..."
	docker-compose restart
	@echo "✅ Containers restarted"

logs:
	docker-compose logs -f

logs-backend:
	docker-compose logs -f backend

logs-frontend:
	docker-compose logs -f frontend

ps:
	@echo "📊 Running Containers:"
	docker-compose ps

dev:
	@echo "🔨 Starting development environment..."
	docker-compose -f docker-compose.dev.yml up

shell-backend:
	docker-compose exec backend bash

shell-frontend:
	docker-compose exec frontend sh

clean:
	@echo "🧹 Cleaning up containers and images..."
	docker-compose down
	@echo "✅ Cleanup complete"

clean-volumes:
	@echo "🧹 Cleaning up everything including volumes..."
	docker-compose down -v
	docker system prune -f
	@echo "✅ Full cleanup complete"