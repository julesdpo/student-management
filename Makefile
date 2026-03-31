# Makefile — shortcuts for Docker Compose environments and Kubernetes
# Usage: make <target>

BASE := docker compose -f docker-compose.yml
DEV  := $(BASE) -f docker-compose.dev.yml
UAT  := $(BASE) -f docker-compose.uat.yml
PRD  := $(BASE) -f docker-compose.prd.yml

.PHONY: dev-up dev-down uat-up uat-down prd-up prd-down logs-dev ps clean \
        k8s-setup k8s-deploy k8s-status k8s-forward \
        k8s-logs-backend k8s-logs-frontend k8s-down

# ── DOCKER COMPOSE — DEV ─────────────────────────────────────────────────────

dev-up:
	$(DEV) up -d --build

dev-down:
	$(DEV) down

# ── DOCKER COMPOSE — UAT ─────────────────────────────────────────────────────

uat-up:
	$(UAT) up -d --build

uat-down:
	$(UAT) down

# ── DOCKER COMPOSE — PRD ─────────────────────────────────────────────────────

prd-up:
	$(PRD) up -d --build

prd-down:
	$(PRD) down

# ── DOCKER COMPOSE — UTILITIES ───────────────────────────────────────────────

logs-dev:
	$(DEV) logs -f

ps:
	docker compose ps

# Remove all containers, networks, and volumes (destructive — wipes DB data)
clean:
	docker compose down -v --remove-orphans

# ── KUBERNETES ───────────────────────────────────────────────────────────────

# Start Minikube, enable metrics-server, and build images directly inside
# Minikube's Docker daemon so imagePullPolicy: Never works correctly
k8s-setup:
	minikube start --memory=4096 --cpus=4
	minikube addons enable metrics-server
	eval $$(minikube docker-env) && \
	  docker build -t student-management/backend-node:latest ./backend-node && \
	  docker build \
	    --build-arg NEXT_PUBLIC_API_URL=http://localhost:4000 \
	    -t student-management/frontend:latest ./frontend

# Apply the combined manifest and wait for all rollouts to complete
k8s-deploy:
	kubectl apply -f kubernetes/manifest.yaml
	kubectl rollout status deployment/backend-node -n student-management
	kubectl rollout status deployment/frontend -n student-management

# Show all resources in the namespace
k8s-status:
	kubectl get all -n student-management

# Port-forward frontend and backend to localhost (both run in background)
k8s-forward:
	kubectl port-forward svc/frontend 3000:3000 -n student-management &
	kubectl port-forward svc/backend-node 4000:4000 -n student-management &

# Stream logs from backend pods
k8s-logs-backend:
	kubectl logs -f deployment/backend-node -n student-management

# Stream logs from frontend pods
k8s-logs-frontend:
	kubectl logs -f deployment/frontend -n student-management

# Destroy the entire namespace (removes all k8s resources for this project)
k8s-down:
	kubectl delete namespace student-management
