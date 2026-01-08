import React, { useState, useEffect } from 'react';
import './NetworkTraffic.css';

function NetworkTraffic({ onStatsUpdate }) {
  const [pcapFiles, setPcapFiles] = useState([]);
  const [uploadStatus, setUploadStatus] = useState(null);
  const [analysisStatus, setAnalysisStatus] = useState(null);
  const [progress, setProgress] = useState(0);
  const [results, setResults] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiEnabled, setAiEnabled] = useState(false);

  useEffect(() => {
    loadPcapFiles();
  }, []);

  useEffect(() => {
    let interval;
    if (isAnalyzing) {
      interval = setInterval(checkStatus, 1000);
    }
    return () => clearInterval(interval);
  }, [isAnalyzing]);

  const loadPcapFiles = async () => {
    try {
      const response = await fetch('/api/pcap-files');
      const data = await response.json();
      setPcapFiles(data);
    } catch (error) {
      console.error('Error loading PCAP files:', error);
    }
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploadStatus({ type: 'info', message: `Uploading ${file.name}...` });

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('/api/upload-pcap', {
        method: 'POST',
        body: formData
      });

      const result = await response.json();

      if (result.success) {
        setUploadStatus({ 
          type: 'success', 
          message: `✅ Uploaded: ${result.filename} (${(result.size / 1024).toFixed(2)} KB)` 
        });
        loadPcapFiles();
        if (onStatsUpdate) onStatsUpdate();
      } else {
        setUploadStatus({ type: 'error', message: `❌ Error: ${result.error}` });
      }
    } catch (error) {
      setUploadStatus({ type: 'error', message: `❌ Upload failed: ${error.message}` });
    }
  };

  const analyzePcap = async (filename) => {
    setIsAnalyzing(true);
    setProgress(0);
    setResults('');
    setAnalysisStatus(`Analyzing ${filename}...`);

    try {
      const response = await fetch('/api/analyze-pcap', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ filename, ai_enabled: aiEnabled })
      });

      const result = await response.json();

      if (!result.success) {
        setAnalysisStatus(`Error: ${result.error}`);
        setIsAnalyzing(false);
      }
    } catch (error) {
      setAnalysisStatus(`Error: ${error.message}`);
      setIsAnalyzing(false);
    }
  };

  const checkStatus = async () => {
    try {
      const response = await fetch('/api/status');
      const status = await response.json();

      setProgress(status.progress);
      setAnalysisStatus(status.message);

      if (status.results && status.results.length > 0 && status.type === 'pcap') {
        setResults(status.results[0]);
      }

      if (!status.running && status.progress === 100) {
        setIsAnalyzing(false);
        if (onStatsUpdate) onStatsUpdate();
      }
    } catch (error) {
      console.error('Error checking status:', error);
    }
  };

  return (
    <div className="network-traffic">
      <div className="traffic-card">
        <h2 className="section-title">📁 Upload PCAP File</h2>
        <div 
          className="file-upload-zone"
          onClick={() => document.getElementById('pcap-file-input').click()}
        >
          <input
            type="file"
            id="pcap-file-input"
            accept=".pcap,.pcapng"
            onChange={handleFileUpload}
            style={{ display: 'none' }}
          />
          <div className="upload-icon">🌐</div>
          <p className="upload-text">Click to browse or drag & drop PCAP file</p>
          <p className="upload-hint">Supports: .pcap, .pcapng</p>
        </div>

        {uploadStatus && (
          <div className={`status-message ${uploadStatus.type}`}>
            {uploadStatus.message}
          </div>
        )}
      </div>

      <div className="traffic-card">
        <div className="section-header">
          <h2 className="section-title">📦 Uploaded PCAP Files</h2>
          <button className="btn-secondary" onClick={loadPcapFiles}>
            🔄 Refresh
          </button>
        </div>

        <div className="ai-checkbox">
          <label>
            <input
              type="checkbox"
              checked={aiEnabled}
              onChange={(e) => setAiEnabled(e.target.checked)}
            />
            🤖 Enable AI Analysis
          </label>
        </div>

        {pcapFiles.length === 0 ? (
          <p className="no-files">No PCAP files uploaded yet.</p>
        ) : (
          <div className="files-table">
            <div className="table-header">
              <div>Filename</div>
              <div>Size</div>
              <div>Modified</div>
              <div>Action</div>
            </div>
            {pcapFiles.map((file, index) => (
              <div key={index} className="table-row">
                <div className="file-name">{file.name}</div>
                <div>{(file.size / 1024).toFixed(2)} KB</div>
                <div>{new Date(file.modified).toLocaleString()}</div>
                <div>
                  <button 
                    className="btn-analyze"
                    onClick={() => analyzePcap(file.name)}
                    disabled={isAnalyzing}
                  >
                    ▶️ Analyze
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {isAnalyzing && (
        <div className="traffic-card">
          <h2 className="section-title">📊 Progress</h2>
          <div className="progress-container">
            <div className="progress-bar" style={{ width: `${progress}%` }}></div>
          </div>
          <p className="progress-text">{analysisStatus}</p>
        </div>
      )}

      <div className="traffic-card">
        <h2 className="section-title">📋 Analysis Results</h2>
        <div className="results-box">
          {results ? (
            <pre>{results}</pre>
          ) : (
            <p className="no-results">No PCAP analysis results yet. Select a file to analyze.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default NetworkTraffic;
