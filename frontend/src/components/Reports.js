import React, { useState, useEffect } from 'react';
import './Reports.css';

function Reports({ onStatsUpdate }) {
  const [reports, setReports] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');

  useEffect(() => {
    loadReports();
  }, []);

  const loadReports = async () => {
    try {
      const response = await fetch('/api/reports');
      const data = await response.json();
      setReports(data);
    } catch (error) {
      console.error('Error loading reports:', error);
    }
  };

  const downloadReport = (filename) => {
    window.open(`/api/report/${filename}`, '_blank');
  };

  const deleteReport = async (filename) => {
    if (!window.confirm(`Delete ${filename}?`)) return;

    try {
      const response = await fetch(`/api/report/delete/${filename}`, {
        method: 'DELETE'
      });

      const result = await response.json();

      if (result.success) {
        loadReports();
        if (onStatsUpdate) onStatsUpdate();
      } else {
        alert(`Error: ${result.error}`);
      }
    } catch (error) {
      alert(`Delete failed: ${error.message}`);
    }
  };

  const filteredReports = reports.filter(report => {
    const matchesSearch = report.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = filterCategory === 'all' || report.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const getCategoryBadge = (category) => {
    const colors = {
      log_analysis: '#00d9ff',
      pcap_analysis: '#b537f2'
    };
    return colors[category] || '#8b92a7';
  };

  const getFileIcon = (filename) => {
    if (filename.endsWith('.html')) return '🌐';
    if (filename.endsWith('.json')) return '📋';
    if (filename.endsWith('.csv')) return '📊';
    if (filename.endsWith('.txt')) return '📄';
    return '📁';
  };

  return (
    <div className="reports">
      <div className="reports-card">
        <div className="reports-header">
          <h2 className="section-title">📄 Generated Reports</h2>
          <button className="btn-secondary" onClick={loadReports}>
            🔄 Refresh
          </button>
        </div>

        <div className="reports-controls">
          <input
            type="text"
            className="search-input"
            placeholder="🔍 Search reports..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <select 
            className="filter-select"
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
          >
            <option value="all">All Categories</option>
            <option value="log_analysis">Log Analysis</option>
            <option value="pcap_analysis">Network Analysis</option>
          </select>
        </div>

        {filteredReports.length === 0 ? (
          <p className="no-reports">
            {searchQuery || filterCategory !== 'all' 
              ? 'No reports match your search.' 
              : 'No reports generated yet.'}
          </p>
        ) : (
          <div className="reports-table">
            <div className="table-header">
              <div>Report Name</div>
              <div>Category</div>
              <div>Size</div>
              <div>Date</div>
              <div>Actions</div>
            </div>
            {filteredReports.map((report, index) => (
              <div key={index} className="table-row">
                <div className="report-name">
                  <span className="file-icon">{getFileIcon(report.name)}</span>
                  {report.name}
                </div>
                <div>
                  <span 
                    className="category-badge"
                    style={{ backgroundColor: `${getCategoryBadge(report.category)}33`, borderColor: getCategoryBadge(report.category) }}
                  >
                    {report.category.replace('_', ' ').toUpperCase()}
                  </span>
                </div>
                <div>{report.size.toFixed(2)} KB</div>
                <div>{new Date(report.modified).toLocaleDateString()}</div>
                <div className="actions">
                  <button 
                    className="btn-download"
                    onClick={() => downloadReport(report.name)}
                    title="Download"
                  >
                    📥
                  </button>
                  <button 
                    className="btn-delete"
                    onClick={() => deleteReport(report.name)}
                    title="Delete"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="reports-summary">
          <p>Showing {filteredReports.length} of {reports.length} reports</p>
        </div>
      </div>
    </div>
  );
}

export default Reports;
