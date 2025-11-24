import React from 'react';
import './Welcome.css';

function Welcome({ user, onContinue }) {
  return (
    <div className="welcome-screen">
      <div className="welcome-container">
        <div className="welcome-header">
          <div className="success-icon">✓</div>
          <h1>Welcome to Async.Corp!</h1>
          <p className="welcome-subtitle">Your account has been created successfully</p>
        </div>

        <div className="welcome-content">
          <div className="user-info">
            <div className="avatar">👤</div>
            <h2>{user.name}</h2>
            <p className="user-email">{user.email}</p>
          </div>

          <div className="welcome-features">
            <h3>You now have access to:</h3>
            <div className="features-list">
              <div className="feature-item-welcome">
                <span className="feature-icon">🎨</span>
                <div>
                  <h4>Card Designer</h4>
                  <p>Create custom keycards with your logo and colors</p>
                </div>
              </div>
              <div className="feature-item-welcome">
                <span className="feature-icon">🚀</span>
                <div>
                  <h4>Instant Deployment</h4>
                  <p>Push your designs to production in one click</p>
                </div>
              </div>
              <div className="feature-item-welcome">
                <span className="feature-icon">📊</span>
                <div>
                  <h4>Dashboard</h4>
                  <p>Track all your deployments and orders</p>
                </div>
              </div>
              <div className="feature-item-welcome">
                <span className="feature-icon">📥</span>
                <div>
                  <h4>Download Designs</h4>
                  <p>Export your card designs as high-quality images</p>
                </div>
              </div>
            </div>
          </div>

          <button onClick={onContinue} className="continue-button">
            Continue to Dashboard →
          </button>

          <p className="welcome-note">
            Everything is 100% free. No payment method required.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Welcome;
