import React, { useState, useEffect } from "react";
import "./App.css";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Dashboard from "./components/Dashboard";
import Welcome from "./components/Welcome";

function App() {
  const [user, setUser] = useState(null);
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);

  useEffect(() => {
    // Check if user is already logged in
    const savedUser = localStorage.getItem("currentUser");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem("currentUser", JSON.stringify(userData));
    setShowLogin(false);
    // Don't show welcome for returning users
  };

  const handleSignup = (userData) => {
    setUser(userData);
    localStorage.setItem("currentUser", JSON.stringify(userData));
    setShowSignup(false);
    setShowWelcome(true); // Show welcome screen for new users
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("currentUser");
  };

  const openLogin = () => {
    setShowLogin(true);
    setShowSignup(false);
  };

  const openSignup = () => {
    setShowSignup(true);
    setShowLogin(false);
  };

  const handleContinueToDashboard = () => {
    setShowWelcome(false);
  };

  // If user just signed up, show welcome screen
  if (user && showWelcome) {
    return <Welcome user={user} onContinue={handleContinueToDashboard} />;
  }

  // If user is logged in, show dashboard
  if (user) {
    return <Dashboard user={user} onLogout={handleLogout} />;
  }

  return (
    <div className="App">
      {/* Auth Modals */}
      {showLogin && (
        <Login onLogin={handleLogin} onSwitchToSignup={openSignup} />
      )}
      {showSignup && (
        <Signup onSignup={handleSignup} onSwitchToLogin={openLogin} />
      )}

      {/* Header/Navigation */}
      <header className="header">
        <div className="container">
          <div className="logo">
            <h1>Async.Corp</h1>
            <p className="tagline">Design. Deploy. Done.</p>
          </div>
          <nav className="nav">
            <a href="#how">How It Works</a>
            <a href="#designer">Designer</a>
            <a href="#pricing">Pricing</a>
            <a href="#docs">Docs</a>
            <button onClick={openLogin} className="nav-login">
              Login
            </button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h2>Design Your Keycard. Download & Print.</h2>
          <p>
            Create custom keycard designs with our visual editor. Download
            high-quality files ready for printing.
          </p>
          <div className="hero-buttons">
            <button className="btn-primary" onClick={openSignup}>
              Start Designing
            </button>
            <button
              className="btn-secondary"
              onClick={() =>
                document
                  .getElementById("how")
                  .scrollIntoView({ behavior: "smooth" })
              }
            >
              View Examples
            </button>
          </div>
          <div className="hero-demo">
            <div className="code-snippet">
              <div className="code-header">
                <span>card-config.json</span>
              </div>
              <pre>{`{
  "type": "RFID",
  "frequency": "13.56MHz",
  "design": "upload/logo.png",
  "quantity": 500,
  "deploy": true
}`}</pre>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="container">
          <div className="stat-card">
            <h3>Instant</h3>
            <p>Design Download</p>
          </div>
          <div className="stat-card">
            <h3>10K+</h3>
            <p>Deployments</p>
          </div>
          <div className="stat-card">
            <h3>99.9%</h3>
            <p>Uptime</p>
          </div>
          <div className="stat-card">
            <h3>API</h3>
            <p>First</p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how" className="services">
        <div className="container">
          <h2>Three Steps to Production</h2>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">🎨</div>
              <div className="step-number">01</div>
              <h3>Design Your Card</h3>
              <p>
                Use our visual editor or upload your own design files. Customize
                colors, logos, and security features in real-time.
              </p>
            </div>
            <div className="service-card">
              <div className="service-icon">⚙️</div>
              <div className="step-number">02</div>
              <h3>Configure & Save</h3>
              <p>
                Select RFID type, customize colors and text. Save your designs
                to your dashboard instantly.
              </p>
            </div>
            <div className="service-card">
              <div className="service-icon">📥</div>
              <div className="step-number">03</div>
              <h3>Download & Print</h3>
              <p>
                Download your design as high-quality PNG. Print with any card
                printer or printing service.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Designer Section */}
      <section id="designer" className="designer-section">
        <div className="container">
          <h2>Interactive Card Designer</h2>
          <p className="section-subtitle">
            Drag, drop, and deploy. It's that simple.
          </p>
          <div className="designer-demo">
            <div className="designer-sidebar">
              <h3>Card Options</h3>
              <div className="option-group">
                <label>Card Type</label>
                <select className="form-input">
                  <option>RFID - 13.56MHz</option>
                  <option>RFID - 125kHz</option>
                  <option>Magnetic Stripe</option>
                  <option>Smart Chip</option>
                </select>
              </div>
              <div className="option-group">
                <label>Quantity</label>
                <input type="number" className="form-input" placeholder="500" />
              </div>
              <div className="option-group">
                <label>Upload Design</label>
                <button className="upload-btn">Choose File</button>
              </div>
              <button className="btn-primary full-width" onClick={openSignup}>
                Deploy to Production →
              </button>
            </div>
            <div className="designer-preview">
              <div className="card-preview">
                <div className="card-mockup">
                  <div className="card-logo">LOGO</div>
                  <div className="card-chip">🔲</div>
                  <div className="card-text">Your Company</div>
                  <div className="card-number">**** **** **** 1234</div>
                </div>
              </div>
              <p className="preview-label">Live Preview</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="features-grid-section">
        <div className="container">
          <h2>Everything You Need</h2>
          <div className="features-grid">
            <div className="feature-item">
              <span className="feature-emoji">🚀</span>
              <h4>Instant Deploy</h4>
              <p>No quotes. No delays. Click deploy and we start production.</p>
            </div>
            <div className="feature-item">
              <span className="feature-emoji">🔌</span>
              <h4>RESTful API</h4>
              <p>Automate orders via our API. Perfect for CI/CD workflows.</p>
            </div>
            <div className="feature-item">
              <span className="feature-emoji">📊</span>
              <h4>Real-Time Dashboard</h4>
              <p>Track production status, shipments, and usage analytics.</p>
            </div>
            <div className="feature-item">
              <span className="feature-emoji">🔒</span>
              <h4>Enterprise Security</h4>
              <p>Encryption, secure encoding, and compliance built-in.</p>
            </div>
            <div className="feature-item">
              <span className="feature-emoji">🖨️</span>
              <h4>Print-Ready Files</h4>
              <p>High-resolution PNG downloads optimized for card printers.</p>
            </div>
            <div className="feature-item">
              <span className="feature-emoji">💡</span>
              <h4>Version Control</h4>
              <p>Save designs, rollback versions, A/B test card variants.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="pricing-section">
        <div className="container">
          <h2>100% Free. Forever.</h2>
          <p className="section-subtitle">
            No credit card required. No hidden fees. Just design and deploy.
          </p>
          <div className="free-pricing-card">
            <div className="free-badge">FREE</div>
            <h3>Everything Included</h3>
            <ul className="pricing-features">
              <li>✓ Unlimited card designs</li>
              <li>✓ All RFID types supported</li>
              <li>✓ Custom colors and logos</li>
              <li>✓ API access included</li>
              <li>✓ Real-time dashboard</li>
              <li>✓ Download your designs</li>
              <li>✓ Instant PNG export</li>
              <li>✓ Enterprise-grade security</li>
              <li>✓ Print-ready files</li>
              <li>✓ 24/7 support</li>
            </ul>
            <button className="btn-primary large" onClick={openSignup}>
              Start Designing Free →
            </button>
            <p className="free-note">No payment method required. Ever.</p>
          </div>
        </div>
      </section>

      {/* API Example */}
      <section id="docs" className="api-section">
        <div className="container">
          <h2>Developer First</h2>
          <p className="section-subtitle">
            Integrate keycard production into your workflow
          </p>
          <div className="api-demo">
            <div className="code-snippet large">
              <div className="code-header">
                <span>deploy.sh</span>
              </div>
              <pre>{`curl -X POST https://api.async.corp/v1/cards \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "design": "base64_encoded_image",
    "type": "RFID_13.56MHz",
    "quantity": 1000,
    "encoding": "encrypted",
    "download": true
  }'

# Response
{
  "deployment_id": "deploy_abc123",
  "status": "production",
  "eta": "2025-11-25T10:00:00Z",
  "tracking": "https://track.async.corp/abc123"
}`}</pre>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <h2>Ready to Ship?</h2>
          <p>
            Join thousands of teams deploying keycards at the speed of code.
          </p>
          <div className="hero-buttons">
            <button className="btn-primary large" onClick={openSignup}>
              Start Designing Now
            </button>
            <button className="btn-secondary large" onClick={openLogin}>
              Talk to Sales
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h4>Async.Corp</h4>
              <p>Keycard deployment platform</p>
            </div>
            <div className="footer-section">
              <h4>Product</h4>
              <a href="#designer">Designer</a>
              <a href="#pricing">Pricing</a>
              <a href="#docs">API Docs</a>
            </div>
            <div className="footer-section">
              <h4>Company</h4>
              <a href="#about">About</a>
              <a href="#blog">Blog</a>
              <a href="#careers">Careers</a>
            </div>
            <div className="footer-section">
              <h4>Support</h4>
              <a href="#help">Help Center</a>
              <a href="#status">Status</a>
              <a href="#contact">Contact</a>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2025 Async.Corp. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
