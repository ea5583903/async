import React, { useState, useRef } from "react";
import "./Dashboard.css";

function Dashboard({ user, onLogout }) {
  const cardRef = useRef(null);
  const [activeTab, setActiveTab] = useState("design"); // design, deployments, about
  const [deployments, setDeployments] = useState(
    JSON.parse(localStorage.getItem(`deployments_${user.id}`) || "[]"),
  );

  const [cardType, setCardType] = useState("RFID_13.56MHz");
  const [quantity, setQuantity] = useState(500);
  const [designFile, setDesignFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);

  // Customization fields
  const [companyName, setCompanyName] = useState(user.name || "Your Company");
  const [cardNumber, setCardNumber] = useState("**** **** **** 1234");
  const [keywords, setKeywords] = useState("");
  const [cardColor, setCardColor] = useState("#2d3748");

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setDesignFile(file);

      // Create image preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDeploy = (e) => {
    e.preventDefault();

    const newDeployment = {
      id: `deploy_${Date.now()}`,
      type: cardType,
      quantity: quantity,
      status: "production",
      createdAt: new Date().toISOString(),
      eta: new Date(Date.now() + 48 * 60 * 60 * 1000).toISOString(),
      design: designFile ? designFile.name : "Default Design",
      companyName: companyName,
      cardNumber: cardNumber,
      keywords: keywords,
      cardColor: cardColor,
      // Don't store full image to save space - just store that it exists
      hasImage: !!imagePreview,
    };

    // Keep only last 10 deployments to prevent quota issues
    const updatedDeployments = [newDeployment, ...deployments].slice(0, 10);

    try {
      setDeployments(updatedDeployments);
      localStorage.setItem(
        `deployments_${user.id}`,
        JSON.stringify(updatedDeployments),
      );

      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    } catch (error) {
      if (error.name === "QuotaExceededError") {
        alert(
          "ERROR: Storage quota exceeded! Your deployment was saved but older deployments were removed to free up space.",
        );
        // Try again with fewer deployments
        const reducedDeployments = updatedDeployments.slice(0, 5);
        setDeployments(reducedDeployments);
        try {
          localStorage.setItem(
            `deployments_${user.id}`,
            JSON.stringify(reducedDeployments),
          );
        } catch (e) {
          console.error("Failed to save deployments:", e);
        }
      } else {
        alert("ERROR: Failed to save deployment. Please try again.");
        console.error("Deployment error:", error);
      }
    }

    // Don't reset form - keep user's settings for next deployment
  };

  const handleDeleteDeployment = (deploymentId) => {
    const updatedDeployments = deployments.filter((d) => d.id !== deploymentId);
    setDeployments(updatedDeployments);
    localStorage.setItem(
      `deployments_${user.id}`,
      JSON.stringify(updatedDeployments),
    );
  };

  const handleDownloadCard = async () => {
    try {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");

      canvas.width = 856;
      canvas.height = 540;

      if (imagePreview) {
        const img = new Image();
        img.src = imagePreview;
        await new Promise((resolve) => {
          img.onload = () => {
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            ctx.fillStyle = "rgba(0, 0, 0, 0.3)";
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            resolve();
          };
        });
      } else {
        const gradient = ctx.createLinearGradient(
          0,
          0,
          canvas.width,
          canvas.height,
        );
        gradient.addColorStop(0, cardColor);
        gradient.addColorStop(1, cardColor + "dd");
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      ctx.fillStyle = "white";
      ctx.font = "bold 48px Arial";
      ctx.fillText(
        imagePreview ? "" : companyName.substring(0, 10).toUpperCase(),
        60,
        100,
      );

      ctx.font = "32px Arial";
      ctx.fillText("🔲", 60, 200);

      ctx.font = "24px Arial";
      ctx.fillText(companyName, 60, 420);

      ctx.font = "28px monospace";
      ctx.fillText(cardNumber, 60, 480);

      const link = document.createElement("a");
      link.download = `keycard-${Date.now()}.png`;
      link.href = canvas.toDataURL();
      link.click();
    } catch (error) {
      console.error("Download failed:", error);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "production":
        return "#00ad9f";
      case "shipping":
        return "#f59e0b";
      case "delivered":
        return "#10b981";
      default:
        return "#666";
    }
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="container">
          <div className="logo">
            <h1>Async.Corp</h1>
            <p className="tagline">Dashboard</p>
          </div>
          <div className="user-menu">
            <span className="user-name">👤 {user.name}</span>
            <button onClick={onLogout} className="logout-btn">
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="dashboard-tabs">
        <div className="container">
          <button
            className={`tab-btn ${activeTab === "design" ? "active" : ""}`}
            onClick={() => setActiveTab("design")}
          >
            🎨 Design & Create
          </button>
          <button
            className={`tab-btn ${activeTab === "deployments" ? "active" : ""}`}
            onClick={() => setActiveTab("deployments")}
          >
            📦 My Deployments
          </button>
          <button
            className={`tab-btn ${activeTab === "about" ? "active" : ""}`}
            onClick={() => setActiveTab("about")}
          >
            👤 About Me
          </button>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="container">
          {activeTab === "design" && (
            <>
              <h2 className="dashboard-title">Deploy New Keycard</h2>

              {showSuccess && (
                <div className="success-message">
                  🚀 Deployment successful! Your cards are in production.
                </div>
              )}

              <div className="designer-layout">
                <div className="designer-panel">
                  <form onSubmit={handleDeploy}>
                    <div className="form-section">
                      <h3>Card Configuration</h3>

                      <div className="option-group">
                        <label>Card Type</label>
                        <select
                          value={cardType}
                          onChange={(e) => setCardType(e.target.value)}
                          className="form-input"
                        >
                          <option value="RFID_13.56MHz">RFID - 13.56MHz</option>
                          <option value="RFID_125kHz">RFID - 125kHz</option>
                          <option value="Magnetic">Magnetic Stripe</option>
                          <option value="SmartChip">Smart Chip</option>
                        </select>
                      </div>

                      <div className="option-group">
                        <label>Quantity</label>
                        <input
                          type="number"
                          value={quantity}
                          onChange={(e) =>
                            setQuantity(parseInt(e.target.value))
                          }
                          min="1"
                          max="10000"
                          className="form-input"
                        />
                      </div>

                      <div className="option-group">
                        <label>Upload Logo/Design</label>
                        <input
                          type="file"
                          onChange={handleFileUpload}
                          accept="image/*"
                          className="file-input"
                        />
                        {designFile && (
                          <div className="file-name">
                            📎 {designFile.name}
                            <button
                              type="button"
                              onClick={() => {
                                setDesignFile(null);
                                setImagePreview(null);
                              }}
                              className="clear-file"
                            >
                              ✕
                            </button>
                          </div>
                        )}
                      </div>

                      <div className="option-group">
                        <label>Company Name</label>
                        <input
                          type="text"
                          value={companyName}
                          onChange={(e) => setCompanyName(e.target.value)}
                          className="form-input"
                          placeholder="Your Company"
                        />
                      </div>

                      <div className="option-group">
                        <label>Card Number</label>
                        <input
                          type="text"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          className="form-input"
                          placeholder="**** **** **** 1234"
                        />
                      </div>

                      <div className="option-group">
                        <label>Card Color</label>
                        <div className="color-picker-group">
                          <input
                            type="color"
                            value={cardColor}
                            onChange={(e) => setCardColor(e.target.value)}
                            className="color-input"
                          />
                          <input
                            type="text"
                            value={cardColor}
                            onChange={(e) => setCardColor(e.target.value)}
                            className="form-input color-text"
                            placeholder="#2d3748"
                          />
                        </div>
                      </div>

                      <div className="option-group">
                        <label>Keywords/Tags (comma separated)</label>
                        <input
                          type="text"
                          value={keywords}
                          onChange={(e) => setKeywords(e.target.value)}
                          className="form-input"
                          placeholder="e.g., secure, premium, hotel"
                        />
                        {keywords && (
                          <div className="keywords-display">
                            {keywords.split(",").map((kw, idx) => (
                              <span key={idx} className="keyword-tag">
                                {kw.trim()}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <button type="submit" className="deploy-button">
                        🚀 Deploy to Production
                      </button>
                    </div>
                  </form>

                  <div className="cost-estimate">
                    <h4>Cost Estimate</h4>
                    <div className="cost-row">
                      <span>Cards ({quantity}x)</span>
                      <span>${(quantity * 0.35).toFixed(2)}</span>
                    </div>
                    <div className="cost-row">
                      <span>Shipping</span>
                      <span>$25.00</span>
                    </div>
                    <div className="cost-row total">
                      <span>Total</span>
                      <span>${(quantity * 0.35 + 25).toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                <div className="preview-panel">
                  <h3>Live Card Preview</h3>
                  <div className="card-preview-large">
                    <div
                      ref={cardRef}
                      className="card-mockup-large"
                      style={{
                        backgroundImage: imagePreview
                          ? `url('${imagePreview}')`
                          : "none",
                        backgroundColor: imagePreview
                          ? "transparent"
                          : cardColor,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        backgroundRepeat: "no-repeat",
                      }}
                    >
                      {imagePreview && (
                        <div className="card-overlay-dark"></div>
                      )}
                      <div className="card-content-overlay">
                        <div className="card-logo-large">
                          {imagePreview
                            ? ""
                            : companyName.substring(0, 10).toUpperCase()}
                        </div>
                        <div className="card-chip-large">🔲</div>
                        <div className="card-text-large">{companyName}</div>
                        <div className="card-number-large">{cardNumber}</div>
                        <div className="card-type-badge">{cardType}</div>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={handleDownloadCard}
                    className="download-button"
                    type="button"
                  >
                    📥 Download Card Design
                  </button>
                  <p className="preview-note">
                    {imagePreview
                      ? "Your uploaded image will be printed on the card"
                      : "Upload an image to see it on the card preview"}
                  </p>
                  {keywords && (
                    <div className="preview-keywords">
                      <strong>Tags:</strong> {keywords}
                    </div>
                  )}
                </div>
              </div>
            </>
          )}

          {activeTab === "deployments" && (
            <div className="deployments-section">
              <h2 className="section-title">My Deployments</h2>

              {deployments.length === 0 ? (
                <div className="empty-state">
                  <p>
                    No deployments yet. Create your first deployment in the
                    Design tab!
                  </p>
                </div>
              ) : (
                <div className="deployments-grid">
                  {deployments.map((deployment) => (
                    <div key={deployment.id} className="deployment-card">
                      <div className="deployment-header">
                        <h4>{deployment.id}</h4>
                        <div className="header-actions">
                          <span
                            className="status-badge"
                            style={{
                              background: getStatusColor(deployment.status),
                            }}
                          >
                            {deployment.status}
                          </span>
                          <button
                            onClick={() =>
                              handleDeleteDeployment(deployment.id)
                            }
                            className="delete-btn"
                            title="Delete deployment"
                          >
                            🗑️
                          </button>
                        </div>
                      </div>
                      {deployment.hasImage && (
                        <div className="deployment-preview-placeholder">
                          🖼️ Custom Image
                        </div>
                      )}
                      <div className="deployment-details">
                        <div className="detail-row">
                          <span className="detail-label">Type:</span>
                          <span>{deployment.type}</span>
                        </div>
                        <div className="detail-row">
                          <span className="detail-label">Quantity:</span>
                          <span>{deployment.quantity} cards</span>
                        </div>
                        <div className="detail-row">
                          <span className="detail-label">Company:</span>
                          <span>{deployment.companyName}</span>
                        </div>
                        {deployment.keywords && (
                          <div className="detail-row">
                            <span className="detail-label">Tags:</span>
                            <span>{deployment.keywords}</span>
                          </div>
                        )}
                        <div className="detail-row">
                          <span className="detail-label">ETA:</span>
                          <span>
                            {new Date(deployment.eta).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === "about" && (
            <div className="about-section">
              <h2 className="section-title">About Me</h2>

              <div className="about-card">
                <div className="about-header">
                  <div className="about-avatar">👤</div>
                  <div>
                    <h3>{user.name}</h3>
                    <p className="about-email">{user.email}</p>
                  </div>
                </div>

                <div className="about-details">
                  <div className="about-detail-row">
                    <span className="detail-label">Member Since:</span>
                    <span>{new Date(user.createdAt).toLocaleDateString()}</span>
                  </div>
                  <div className="about-detail-row">
                    <span className="detail-label">Total Deployments:</span>
                    <span>{deployments.length}</span>
                  </div>
                  <div className="about-detail-row">
                    <span className="detail-label">Account Type:</span>
                    <span>Free (All Features)</span>
                  </div>
                  <div className="about-detail-row">
                    <span className="detail-label">User ID:</span>
                    <span className="user-id">{user.id}</span>
                  </div>
                </div>

                <div className="about-stats">
                  <h4>Your Activity</h4>
                  <div className="stats-grid">
                    <div className="stat-box">
                      <div className="stat-number">{deployments.length}</div>
                      <div className="stat-label">Deployments</div>
                    </div>
                    <div className="stat-box">
                      <div className="stat-number">
                        {deployments.reduce(
                          (sum, d) => sum + parseInt(d.quantity || 0),
                          0,
                        )}
                      </div>
                      <div className="stat-label">Total Cards</div>
                    </div>
                    <div className="stat-box">
                      <div className="stat-number">
                        {deployments.filter((d) => d.hasImage).length}
                      </div>
                      <div className="stat-label">Custom Designs</div>
                    </div>
                  </div>
                </div>

                <div className="about-actions">
                  <button className="btn-secondary-dashboard">
                    Export Data
                  </button>
                  <button
                    className="btn-danger"
                    onClick={() => {
                      if (
                        window.confirm(
                          "Are you sure you want to delete your account? This cannot be undone.",
                        )
                      ) {
                        localStorage.removeItem(`deployments_${user.id}`);
                        onLogout();
                      }
                    }}
                  >
                    Delete Account
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
