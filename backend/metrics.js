import promClient from 'prom-client';

const { Registry, collectDefaultMetrics, Histogram, Counter, Gauge } = promClient;

const register = new Registry();

collectDefaultMetrics({ register });

const httpRequestDuration = new Histogram({
  name: 'http_request_duration_seconds',
  help: 'Duration of HTTP requests in seconds',
  labelNames: ['method', 'route', 'status_code'],
  buckets: [0.1, 0.3, 0.5, 1, 2, 5],
  registers: [register],
});

const ordersTotal = new Counter({
  name: 'orders_total',
  help: 'Total number of orders',
  labelNames: ['status'],
  registers: [register],
});

const activeCartSessions = new Gauge({
  name: 'active_cart_sessions',
  help: 'Number of active cart sessions',
  registers: [register],
});

const checkoutFailures = new Counter({
  name: 'checkout_failures_total',
  help: 'Total checkout failures',
  registers: [register],
});

export {
  register,
  httpRequestDuration,
  ordersTotal,
  activeCartSessions,
  checkoutFailures,
};
