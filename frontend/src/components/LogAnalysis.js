import React, { useState, useEffect } from 'react';
import './LogAnalysis.css';

function LogAnalysis({ onStatsUpdate }) {
  const [mode, setMode] = useState('automatic');
  const [aiEnabled, setAiEnabled] = useState(true);
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadStatus, setUploadStatus] = useState(null);
  const [analysisStatus, setAnalysisStatus] = useState(null);
  const [progress, setProgress] = useState(0);
  const [results, setResults] = useState([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  useEffect(() => {
    let interval;
    if (isAnalyzing) {
      interval = setInterval(checkStatus, 1000);
    }
    return () => clearInterval(interval);
  }, [isAnalyzing]);

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setSelectedFile(file);
    setUploadStatus({ type: 'info', message: `Uploading ${file.name}...` });

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('/api/upload-log', {
        method: 'POST',
        body: formData
      });

      const result = await response.json();

      if (result.success) {
        setUploadStatus({ 
          type: 'success', 
          message: `✅ Uploaded: ${result.filename} (${(result.size / 1024).toFixed(2)} KB)` 
        });
        setMode('file');
      } else {
        setUploadStatus({ type: 'error', message: `❌ Error: ${result.error}` });
      }
    } catch (error) {
      setUploadStatus({ type: 'error', message: `❌ Upload failed: ${error.message}` });
    }
  };

  const startAnalysis = async () => {
    if (mode === 'file' && !selectedFile) {
      alert('Please upload a log file first.');
      return;
    }

    setIsAnalyzing(true);
    setProgress(0);
    setResults([]);
    setAnalysisStatus('Starting analysis...');

    try {
      const response = await fetch('/api/analyze-log', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: mode,
          filename: selectedFile?.name || '',
          ai_enabled: aiEnabled
        })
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

      if (status.results && status.results.length > 0) {
        setResults(status.results);
      }

      if (!status.running && status.progress === 100) {
        setIsAnalyzing(false);
        if (onStatsUpdate) onStatsUpdate();
      }
    } catch (error) {
      console.error('Error checking status:', error);
    }
  };

  const getResultClass = (line) => {
    if (line.includes('CRITICAL') || line.includes('🔴')) return 'critical';
    if (line.includes('WARNING') || line.includes('⚠️')) return 'warning';
    if (line.includes('✓') || line.toLowerCase().includes('success')) return 'success';
    return 'info';
  };

  return (
    <div className="log-analysis">
      <div className="analysis-card">
        <h2 className="section-title">📁 Upload Log File</h2>
        <div 
          className="file-upload-zone"
          onClick={() => document.getElementById('log-file-input').click()}
        >
          <input
            type="file"
            id="log-file-input"
            accept=".evtx,.csv,.json"
            onChange={handleFileUpload}
            style={{ display: 'none' }}
          />
          <div className="upload-icon">📁</div>
          <p className="upload-text">Click to browse or drag & drop log file</p>
          <p className="upload-hint">Supports: .evtx, .csv, .json</p>
        </div>

        {uploadStatus && (
          <div className={`status-message ${uploadStatus.type}`}>
            {uploadStatus.message}
          </div>
        )}
      </div>

      <div className="analysis-card">
        <h2 className="section-title">⚙️ Analysis Options</h2>
        <div className="options-grid">
          <label className="option-item">
            <input
              type="radio"
              name="mode"
              value="automatic"
              checked={mode === 'automatic'}
              onChange={(e) => setMode(e.target.value)}
            />
            <span>Automatic (Live System)</span>
          </label>
          <label className="option-item">
            <input
              type="radio"
              name="mode"
              value="file"
              checked={mode === 'file'}
              onChange={(e) => setMode(e.target.value)}
            />
            <span>File-Based Analysis</span>
          </label>
          <label className="option-item checkbox">
            <input
              type="checkbox"
              checked={aiEnabled}
              onChange={(e) => setAiEnabled(e.target.checked)}
            />
            <span>🤖 Enable AI Analysis</span>
          </label>
        </div>

        <button className="btn-primary" onClick={startAnalysis} disabled={isAnalyzing}>
          {isAnalyzing ? '⏳ Analyzing...' : '▶️ Start Analysis'}
        </button>
      </div>

      {isAnalyzing && (
        <div className="analysis-card">
          <h2 className="section-title">📊 Progress</h2>
          <div className="progress-container">
            <div className="progress-bar" style={{ width: `${progress}%` }}></div>
          </div>
          <p className="progress-text">{analysisStatus}</p>
        </div>
      )}

      <div className="analysis-card">
        <h2 className="section-title">📋 Analysis Results</h2>
        <div className="results-box">
          {results.length === 0 ? (
            <p className="no-results">No analysis results yet. Start an analysis to see results here.</p>
          ) : (
            results.map((line, index) => (
              <div key={index} className={`result-line ${getResultClass(line)}`}>
                {line}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default LogAnalysis;
