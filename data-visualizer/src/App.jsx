import React from 'react';
import Dashboard from './components/Dashboard';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="app-header">
        <h1>🤖 AI Concept Explainer</h1>
        <p>Watch a Neural Network Learn in Real-Time</p>
        <p style={{ fontSize: '14px', opacity: 0.8 }}>
          Connected to backend - Training in progress...
        </p>
      </header>
      
      <Dashboard />
      
      <footer className="app-footer">
        <p>Built with React, D3.js, GSAP, and Python/Flask</p>
        <p style={{ fontSize: '12px', marginTop: '10px' }}>
          Data updates every 0.5 seconds via WebSocket
        </p>
      </footer>
    </div>
  );
}

export default App;