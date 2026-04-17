import React, { useState } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="app">
      <header className="app-header">
        <div className="logo-container">
          <div className="logo">R</div>
        </div>
        <h1>Welcome to React</h1>
        <p className="subtitle">A new React JS project</p>
        <div className="counter-section">
          <p className="counter-label">You clicked the button</p>
          <p className="counter-value">{count} times</p>
          <div className="button-group">
            <button className="btn btn-primary" onClick={() => setCount(count + 1)}>
              Click Me
            </button>
            <button className="btn btn-secondary" onClick={() => setCount(0)}>
              Reset
            </button>
          </div>
        </div>
        <p className="hint">
          Edit <code>src/App.js</code> and save to reload.
        </p>
      </header>
    </div>
  );
}

export default App;
