# Monitoring Assets

## Grafana dashboard

Import `grafana-dashboard.json` into Grafana, or use it as a ConfigMap for dashboard provisioning.

## Provisioning files

The `provisioning/` folder contains plain Grafana provisioning files you can mount into a Grafana pod:

- `provisioning/datasources/datasource.yaml`
- `provisioning/dashboards/dashboard-provider.yaml`
- `provisioning/dashboards/ecommerce-dashboard.json`

## Helm

App chart:

```bash
helm install ecommerce-app ./helm/ecommerce-app
```

Monitoring stack chart:

```bash
helm install monitoring ./helm/monitoring-stack
```

Monitoring stack example:

```bash
helm repo add prometheus-community https://prometheus-community.github.io/helm-charts
helm repo add grafana https://grafana.github.io/helm-charts
helm repo update
```

Then install the Prometheus and Grafana charts with your preferred values files.

## Minikube

1. Start Minikube:

```bash
minikube start
```

1. Build or load the app image into Minikube:

```bash
docker build -t ecommerce-app:latest .
minikube image load ecommerce-app:latest
```

1. Install the app chart:

```bash
helm install ecommerce-app ./helm/ecommerce-app
```

1. Install the monitoring stack in the same namespace:

```bash
helm install monitoring ./helm/monitoring-stack
```

1. Open the services:

```bash
kubectl port-forward svc/ecommerce-app 3000:3000
kubectl port-forward svc/monitoring-grafana 3001:80
kubectl port-forward svc/monitoring-prometheus-server 3002:80
```

1. Visit:

- App: `http://localhost:3000`
- Grafana: `http://localhost:3001`
- Prometheus: `http://localhost:3002`

If you deploy with the raw `k8s/` manifests, Prometheus should scrape `ecommerce-service:3000`. If you deploy with the Helm app chart, the target is `ecommerce-app:3000`.
