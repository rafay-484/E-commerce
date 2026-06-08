#!/usr/bin/env bash
set -euo pipefail

echo "Starting Minikube..."
minikube start

echo "Building app image..."
eval "$(minikube docker-env)"
docker build -t ecommerce-app:latest .

echo "Deploying app manifests..."
kubectl apply -f k8s/deployment.yaml
kubectl apply -f k8s/service.yaml

echo "Installing Prometheus..."
helm repo add prometheus-community https://prometheus-community.github.io/helm-charts >/dev/null 2>&1 || true
helm repo update >/dev/null
helm install prometheus prometheus-community/prometheus -f k8s/prometheus-values.yaml

echo "Installing Grafana..."
helm repo add grafana https://grafana.github.io/helm-charts >/dev/null 2>&1 || true
helm install grafana grafana/grafana --set adminPassword=admin123

echo "Applying alert rule..."
kubectl apply -f k8s/alert-rule.yaml

echo "Done."
echo "Check pods with: kubectl get pods"
echo "Prometheus: kubectl port-forward svc/prometheus-server 9090:80"
echo "Grafana: kubectl port-forward svc/grafana 3001:80"
