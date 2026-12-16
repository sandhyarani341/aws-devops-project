
import { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [backendStatus, setBackendStatus] = useState('Checking...');
  const [message, setMessage] = useState('');

  useEffect(() => {
    axios.get('http://localhost:5000/')
      .then((response) => {
        setBackendStatus('Connected');
        setMessage(response.data.message);
      })
      .catch(() => {
        setBackendStatus('Disconnected');
        setMessage('Backend connection failed');
      });
  }, []);

  return (
    <div className="dashboard">
      <header>
        <h1>AWS DevOps Project</h1>
        <p>Application Deployment Dashboard</p>
      </header>

      <main>
        <h2>Project Overview</h2>

        <div className="cards">
          <div className="card">
            <h3>Frontend</h3>
            <p className="status">Running</p>
            <p>React Application</p>
          </div>

          <div className="card">
            <h3>Backend</h3>
            <p className="status">{backendStatus}</p>
            <p>{message}</p>
          </div>

          <div className="card">
            <h3>Database</h3>
            <p className="pending">Pending</p>
            <p>AWS RDS</p>
          </div>
        </div>
      </main>

      <footer>
        <p>Built as an AWS DevOps Learning Project</p>
      </footer>
    </div>
  );
}

export default App;
