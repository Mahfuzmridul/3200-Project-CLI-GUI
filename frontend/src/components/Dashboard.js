import React from 'react';
import './Dashboard.css';

function Dashboard({ stats, aiConfig }) {
  const statCards = [
    { icon: '📊', label: 'Total Events', value: stats.total_events, color: '#00d9ff' },
    { icon: '⚠️', label: 'Critical Alerts', value: stats.critical_alerts, color: '#f44336' },
    { icon: '📄', label: 'Reports Generated', value: stats.total_reports, color: '#4caf50' },
    { icon: '🌐', label: 'PCAP Files', value: stats.pcap_files, color: '#b537f2' }
  ];

  return (
    <div className="dashboard">
      <div className="stats-grid">
        {statCards.map((card, index) => (
          <div className="stat-card" key={index}>
            <div className="stat-icon" style={{ color: card.color }}>{card.icon}</div>
            <div className="stat-content">
              <div className="stat-label">{card.label}</div>
              <div className="stat-value" style={{ color: card.color }}>
                {card.value.toLocaleString()}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="dashboard-content">
        <div className="info-card">
          <h2 className="card-title">🚀 Quick Start</h2>
          <div className="quick-actions">
            <div className="action-item">
              <div className="action-icon">📋</div>
              <div>
                <h3>Log Analysis</h3>
                <p>Upload EVTX, CSV, or JSON log files for automated security analysis</p>
              </div>
            </div>
            <div className="action-item">
              <div className="action-icon">🌐</div>
              <div>
                <h3>Network Traffic</h3>
                <p>Analyze PCAP files to detect network anomalies and threats</p>
              </div>
            </div>
            <div className="action-item">
              <div className="action-icon">🤖</div>
              <div>
                <h3>AI-Powered Insights</h3>
                <p>Get intelligent recommendations and threat analysis from AI</p>
              </div>
            </div>
          </div>
        </div>

        <div className="info-card">
          <h2 className="card-title">ℹ️ System Information</h2>
          <div className="info-grid">
            <div className="info-item">
              <span className="info-label">AI Provider:</span>
              <span className="info-value">{aiConfig.provider}</span>
            </div>
            <div className="info-item">
              <span className="info-label">AI Status:</span>
              <span className={`info-badge ${aiConfig.enabled ? 'success' : 'warning'}`}>
                {aiConfig.enabled ? 'Enabled' : 'Disabled'}
              </span>
            </div>
            <div className="info-item">
              <span className="info-label">Platform:</span>
              <span className="info-value">SecureVision Analytics v1.0</span>
            </div>
            <div className="info-item">
              <span className="info-label">Status:</span>
              <span className="info-badge success">Online</span>
            </div>
          </div>
        </div>

        <div className="info-card">
          <h2 className="card-title">💡 Features</h2>
          <div className="features-grid">
            <div className="feature-item">
              <span className="feature-icon">🔍</span>
              <span>Real-time Log Analysis</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">📊</span>
              <span>Advanced Analytics</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">🤖</span>
              <span>AI-Powered Detection</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">📄</span>
              <span>Multi-format Reports</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">🌐</span>
              <span>Network Analysis</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">⚡</span>
              <span>Fast Processing</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
