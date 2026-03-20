const express = require('express');
const os = require('os');
const winston = require('winston');

const app = express();
const PORT = 80;

// Logger
const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [new winston.transports.Console()]
});

// Get IP addresses
function getIPAddresses() {
  const interfaces = os.networkInterfaces();
  let ips = [];

  for (let iface in interfaces) {
    interfaces[iface].forEach((details) => {
      if (details.family === 'IPv4') {
        ips.push(details.address);
      }
    });
  }
  return ips;
}

// Middleware logging
app.use((req, res, next) => {
  logger.info({
    method: req.method,
    url: req.url,
    hostname: os.hostname()
  });
  next();
});

// Health check (for Load Balancer)
app.get('/health', (req, res) => {
  res.status(200).send('OK');
});

// API routes
app.get('/api/info', (req, res) => {
  res.json({
    hostname: os.hostname(),
    ips: getIPAddresses()
  });
});

app.get('/api/payment', (req, res) => {
  res.json({ service: "payment", status: "success" });
});

app.get('/api/register', (req, res) => {
  res.json({ service: "register", status: "success" });
});

app.get('/api/order', (req, res) => {
  res.json({ service: "order", status: "success" });
});

app.get('/api/user', (req, res) => {
  res.json({ service: "user", status: "success" });
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
  logger.info(`Backend running on port ${PORT}`);
});