import React, { useState, useEffect } from 'react';
import { 
  Zap, LayoutDashboard, FileText, Bot, BarChart3, Settings, 
  Search, Bell, CloudUpload, Sparkles, Clock, Target, 
  AlertCircle, UploadCloud, ChevronRight
} from 'lucide-react';
import './index.css';

function App() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleUpload = () => {
    setIsProcessing(true);
    setProgress(0);
  };

  useEffect(() => {
    if (isProcessing) {
      const interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => setIsProcessing(false), 2000);
            return 100;
          }
          return prev + Math.floor(Math.random() * 15) + 5;
        });
      }, 500);
      return () => clearInterval(interval);
    }
  }, [isProcessing]);

  return (
    <div className="app-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="logo-container">
          <div className="logo-icon">
            <Zap size={24} />
          </div>
          <div className="logo-text">FinBot</div>
        </div>

        <nav className="nav-menu">
          <a href="#" className="nav-item active">
            <LayoutDashboard size={20} />
            Dashboard
          </a>
          <a href="#" className="nav-item">
            <FileText size={20} />
            Invoices
          </a>
          <a href="#" className="nav-item">
            <Bot size={20} />
            AI Workflows
          </a>
          <a href="#" className="nav-item">
            <BarChart3 size={20} />
            Analytics
          </a>
          <a href="#" className="nav-item">
            <Settings size={20} />
            Settings
          </a>
        </nav>

        <div className="pro-card">
          <h3>Pro Plan</h3>
          <p>Unlock advanced OCR & unlimited API calls.</p>
          <button className="btn-upgrade">Upgrade Now</button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-wrapper">
        <header className="top-header">
          <div className="search-container">
            <Search size={18} className="search-icon" />
            <input type="text" className="search-input" placeholder="Search invoices, vendors, or amounts..." />
          </div>

          <div className="header-actions">
            <button className="notification-btn">
              <Bell size={20} />
              <span className="badge">3</span>
            </button>
            <div className="user-profile">
              <img src="https://i.pravatar.cc/150?img=11" alt="User" className="avatar" />
              <div className="user-details">
                <span className="user-name">Alex Carter</span>
                <span className="user-role">Admin</span>
              </div>
            </div>
          </div>
        </header>

        <div className="dashboard-container">
          <div className="page-header">
            <div className="page-title">
              <h1>Overview</h1>
              <p>Welcome back! Here's your invoice automation summary.</p>
            </div>
            <button className="btn-primary" onClick={handleUpload}>
              <CloudUpload size={20} />
              Process New Invoice
            </button>
          </div>

          {/* Stats */}
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-header">
                <div className="stat-icon icon-purple">
                  <Sparkles size={24} />
                </div>
                <div className="stat-trend trend-up">
                  +12%
                </div>
              </div>
              <div className="stat-value">1,284</div>
              <div className="stat-label">Auto-processed this month</div>
            </div>
            
            <div className="stat-card">
              <div className="stat-header">
                <div className="stat-icon icon-emerald">
                  <Clock size={24} />
                </div>
                <div className="stat-trend trend-up">
                  +5%
                </div>
              </div>
              <div className="stat-value">142 hrs</div>
              <div className="stat-label">Manual time saved</div>
            </div>

            <div className="stat-card">
              <div className="stat-header">
                <div className="stat-icon icon-blue">
                  <Target size={24} />
                </div>
                <div className="stat-trend trend-neutral">
                  0%
                </div>
              </div>
              <div className="stat-value">99.8%</div>
              <div className="stat-label">AI Extraction Accuracy</div>
            </div>

            <div className="stat-card">
              <div className="stat-header">
                <div className="stat-icon icon-orange">
                  <AlertCircle size={24} />
                </div>
                <div className="stat-trend trend-down">
                  -3%
                </div>
              </div>
              <div className="stat-value">24</div>
              <div className="stat-label">Requires human review</div>
            </div>
          </div>

          {/* Grid Layout */}
          <div className="content-grid">
            {/* AI Processing Panel */}
            <div className="panel">
              <div className="panel-header">
                <h2>Live AI Processing</h2>
                <div className="status-badge">
                  <div className="status-dot"></div>
                  System Online
                </div>
              </div>
              
              <div className="panel-content">
                {!isProcessing ? (
                  <div className="upload-zone" onClick={handleUpload}>
                    <div className="upload-icon">
                      <UploadCloud size={32} />
                    </div>
                    <div className="upload-title">Drag & drop invoices here</div>
                    <div className="upload-subtitle">Supported formats: PDF, JPG, PNG (Max 10MB)</div>
                    <button className="btn-outline">Browse Files</button>
                  </div>
                ) : (
                  <div className="processing-container">
                    <div className="progress-header">
                      <span>Extracting data via OCR...</span>
                      <span>{Math.min(progress, 100)}%</span>
                    </div>
                    <div className="progress-bar-bg">
                      <div 
                        className="progress-fill" 
                        style={{ width: `${Math.min(progress, 100)}%`, transition: 'width 0.5s ease-out' }}
                      ></div>
                    </div>
                    
                    <div className="extracted-data" style={{ opacity: progress > 30 ? 1 : 0.3, transition: 'opacity 0.5s' }}>
                      <div className="data-row">
                        <span className="data-label">Vendor:</span>
                        <span className="data-value">Stripe Inc.</span>
                      </div>
                      <div className="data-row">
                        <span className="data-label">Amount:</span>
                        <span className="data-value value-highlight">$1,299.00</span>
                      </div>
                      <div className="data-row">
                        <span className="data-label">Date:</span>
                        <span className="data-value">May 24, 2026</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Recent Extractions */}
            <div className="panel">
              <div className="panel-header">
                <h2>Recent Extractions</h2>
                <a href="#" className="view-all">View All <ChevronRight size={16} style={{display: 'inline', verticalAlign: 'middle'}}/></a>
              </div>
              <div className="panel-content" style={{ padding: 0 }}>
                <div className="table-container">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Invoice ID</th>
                        <th>Vendor</th>
                        <th>Amount</th>
                        <th>Status</th>
                        <th>Confidence</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>#INV-8924</td>
                        <td>
                          <div className="vendor-cell">
                            <div className="vendor-logo logo-stripe">S</div>
                            <span className="vendor-name">Stripe</span>
                          </div>
                        </td>
                        <td>$1,299.00</td>
                        <td><span className="badge-status status-processed">Processed</span></td>
                        <td>
                          <div className="confidence-score">
                            <div className="score-bar"><div className="score-fill score-high"></div></div>
                            <span>99%</span>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td>#INV-8923</td>
                        <td>
                          <div className="vendor-cell">
                            <div className="vendor-logo logo-aws">A</div>
                            <span className="vendor-name">AWS</span>
                          </div>
                        </td>
                        <td>$4,521.80</td>
                        <td><span className="badge-status status-processed">Processed</span></td>
                        <td>
                          <div className="confidence-score">
                            <div className="score-bar"><div className="score-fill score-high"></div></div>
                            <span>98%</span>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td>#INV-8922</td>
                        <td>
                          <div className="vendor-cell">
                            <div className="vendor-logo logo-adobe">Ad</div>
                            <span className="vendor-name">Adobe</span>
                          </div>
                        </td>
                        <td>$52.99</td>
                        <td><span className="badge-status status-review">Review</span></td>
                        <td>
                          <div className="confidence-score">
                            <div className="score-bar"><div className="score-fill score-medium"></div></div>
                            <span>74%</span>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td>#INV-8921</td>
                        <td>
                          <div className="vendor-cell">
                            <div className="vendor-logo logo-google">G</div>
                            <span className="vendor-name">Google Cloud</span>
                          </div>
                        </td>
                        <td>$840.50</td>
                        <td><span className="badge-status status-processed">Processed</span></td>
                        <td>
                          <div className="confidence-score">
                            <div className="score-bar"><div className="score-fill score-high"></div></div>
                            <span>99%</span>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
            
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
