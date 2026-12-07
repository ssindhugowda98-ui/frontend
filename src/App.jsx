import React from 'react'
import './App.css'

function App() {
  return (
    <div>
      <header className="header">
        <h1>✦ MyCompany</h1>
        <nav>
          <span>Home</span>
          <span>About</span>
          <span>Services</span>
          <span>Contact</span>
        </nav>
        <button>Get Started</button>
      </header>

      <div className="hero">
        <h2>We Build Digital Solutions<br/>For Your Business</h2>
        <p>Website, App, Branding - Ella ondu kadele</p>
        <button>Our Services Nodi</button>
        <button className="btn2">Contact Madi</button>
      </div>

      <div className="cards">
        <div className="card"><h3>💻 Web Development</h3><p>Fast & Modern Websites</p></div>
        <div className="card"><h3>📱 App Development</h3><p>Android & iOS Apps</p></div>
        <div className="card"><h3>🎨 UI Design</h3><p>Beautiful Designs</p></div>
      </div>

      <div className="about">
        <h2>About Us</h2>
        <p>Namma company 100+ clients ge website madidhe. Nimma business na online ge tharona.</p>
        <p>⭐ 100+ Projects &nbsp; | &nbsp; ⭐ 50+ Happy Clients</p>
      </div>

      <footer>© 2026 MyCompany - All Rights Reserved</footer>
    </div>
  )
}

export default App