import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';

// Import components (we'll create these next)
import AddLineItems from './components/AddLineItems';
import AddInventory from './components/AddInventory';
import Shopping from './components/Shopping';

function App() {
  return (
    <Router>
      <div className="App">
        <header className="App-header">
          <nav className="navbar">
            <div className="nav-brand">
              <h1>Store Management System</h1>
            </div>
            <ul className="nav-links">
              <li><Link to="/add-lineitems">Add Line Items</Link></li>
              <li><Link to="/add-inventory">Add Inventory</Link></li>
              <li><Link to="/shopping">Shopping</Link></li>
            </ul>
          </nav>
        </header>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Shopping />} />
            <Route path="/add-lineitems" element={<AddLineItems />} />
            <Route path="/add-inventory" element={<AddInventory />} />
            <Route path="/shopping" element={<Shopping />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
