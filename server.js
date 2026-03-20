const express = require('express');
const os = require('os');

const app = express();
const PORT = 80;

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

// Root - serves frontend
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html');
});

// System Info API
app.get('/api/info', (req, res) => {
  res.json({
    hostname: os.hostname(),
    ips: getIPAddresses()
  });
});

// APIs
app.get('/api/payment', (req, res) => {
  res.json({ message: "Payment API Hit ✅" });
});

app.get('/api/register', (req, res) => {
  res.json({ message: "Register API Hit ✅" });
});

app.get('/api/order', (req, res) => {
  res.json({ message: "Order API Hit ✅" });
});

app.get('/api/user', (req, res) => {
  res.json({ message: "User API Hit ✅" });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});