import React, { useState, useEffect } from 'react';
import './App.css';
import Dashboard from './components/Dashboard';
import LogAnalysis from './components/LogAnalysis';
import NetworkTraffic from './components/NetworkTraffic';
import Reports from './components/Reports';

function App() {
  const [currentTab, setCurrentTab] = useState('dashboard');
  const [stats, setStats] = useState({ total_events: 0, critical_alerts: 0, total_reports: 0, pcap_files: 0 });
  const [aiConfig, setAiConfig] = useState({ enabled: false, provider: 'Loading...' });

  useEffect(() => {
    loadStats();
    loadAIConfig();
    const interval = setInterval(loadStats, 5000);
    return () => clearInterval(interval);
  }, []);

  const loadStats = async () => {
    try {
      const response = await fetch('/api/stats');
      const data = await response.json();
      setStats(data);
    } catch (error) {
      console.error('Error loading stats:', error);
    }
  };

  const loadAIConfig = async () => {
    try {
      const response = await fetch('/api/ai-config');
      const data = await response.json();
      setAiConfig(data);
    } catch (error) {
      console.error('Error loading AI config:', error);
    }
  };

  const renderTab = () => {
    switch (currentTab) {
      case 'dashboard':
        return <Dashboard stats={stats} aiConfig={aiConfig} />;
      case 'log-analysis':
        return <LogAnalysis onStatsUpdate={loadStats} />;
      case 'network-traffic':
        return <NetworkTraffic onStatsUpdate={loadStats} />;
      case 'reports':
        return <Reports onStatsUpdate={loadStats} />;
      default:
        return <Dashboard stats={stats} aiConfig={aiConfig} />;
    }
  };

  return (
    <div className="App">
      <header className="app-header">
        <div className="header-content">
          <div className="header-left">
            <h1 className="app-title">
              <span className="icon">🛡️</span>
              SecureVision Analytics
            </h1>
            <p className="app-subtitle">AI-Powered Security Analysis Platform</p>
          </div>
          <div className="header-right">
            <div className="ai-status">
              <span className={`status-dot ${aiConfig.enabled ? 'active' : 'inactive'}`}></span>
              <span className="status-text">AI: {aiConfig.provider}</span>
            </div>
          </div>
        </div>
      </header>

      <nav className="app-nav">
        <button 
          className={`nav-item ${currentTab === 'dashboard' ? 'active' : ''}`}
          onClick={() => setCurrentTab('dashboard')}
        >
          <span className="nav-icon">📊</span>
          Dashboard
        </button>
        <button 
          className={`nav-item ${currentTab === 'log-analysis' ? 'active' : ''}`}
          onClick={() => setCurrentTab('log-analysis')}
        >
          <span className="nav-icon">📋</span>
          Log Analysis
        </button>
        <button 
          className={`nav-item ${currentTab === 'network-traffic' ? 'active' : ''}`}
          onClick={() => setCurrentTab('network-traffic')}
        >
          <span className="nav-icon">🌐</span>
          Network Traffic
        </button>
        <button 
          className={`nav-item ${currentTab === 'reports' ? 'active' : ''}`}
          onClick={() => setCurrentTab('reports')}
        >
          <span className="nav-icon">📄</span>
          Reports
        </button>
      </nav>

      <main className="app-main">
        {renderTab()}
      </main>

      <footer className="app-footer">
        <p>© 2025 SecureVision Analytics • AI-Powered Security Analysis Platform</p>
      </footer>
    </div>
  );
}

export default App;
