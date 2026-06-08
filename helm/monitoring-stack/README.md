# Monitoring Stack Helm Chart

This umbrella chart installs Prometheus and Grafana and provisions:

- a Prometheus scrape config for the ecommerce app
- a Grafana datasource pointing to Prometheus
- a Grafana dashboard imported automatically from a ConfigMap

## Install

The subcharts are vendored in `charts/`, so a plain install works without a networked dependency build.

```bash
helm install monitoring ./helm/monitoring-stack
```

## Notes

- Install the app chart into the same namespace so Prometheus can reach `ecommerce-app:3000`
- The Grafana dashboard is labeled with `grafana_dashboard=1`
- The datasource ConfigMap is labeled with `grafana_datasource=1`
