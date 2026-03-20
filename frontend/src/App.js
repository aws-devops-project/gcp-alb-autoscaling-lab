import React, { useEffect, useState } from 'react';
import { callAPI } from './api';

function App() {
  const [info, setInfo] = useState({});
  const [result, setResult] = useState('');

  const loadInfo = async () => {
    try {
      const data = await callAPI('/api/info');
      setInfo(data);
    } catch (err) {
      setResult("Backend not reachable ❌");
    }
  };

  const hitAPI = async (endpoint) => {
    try {
      const data = await callAPI(endpoint);
      setResult(`${data.service} → ${data.status}`);
    } catch (err) {
      setResult("API failed ❌");
    }
  };

  useEffect(() => {
    loadInfo();
  }, []);

  return (
    <div className="container">
      <h1>🚀 DevOps 3-Tier Lab</h1>

      <div className="card">
        <h3>Instance Info</h3>
        <p>Hostname: {info.hostname}</p>
        <p>IPs: {info.ips?.join(', ')}</p>
        <button onClick={loadInfo}>Refresh</button>
      </div>

      <div className="card">
        <h3>API Calls</h3>
        <button onClick={() => hitAPI('/api/payment')}>Payment</button>
        <button onClick={() => hitAPI('/api/register')}>Register</button>
        <button onClick={() => hitAPI('/api/order')}>Order</button>
        <button onClick={() => hitAPI('/api/user')}>User</button>

        <p className="result">{result}</p>
      </div>
    </div>
  );
}

export default App;