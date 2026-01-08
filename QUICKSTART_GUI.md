# 🚀 SecureVision Analytics - Quick Start Guide

## What is SecureVision Analytics?

**SecureVision Analytics** is a modern, AI-powered security analysis platform that helps you:

- Analyze Windows Event Logs for security threats
- Examine network traffic (PCAP files) for suspicious activity
- Get AI-powered insights and remediation guidance
- Generate comprehensive reports in multiple formats
- Visualize security data with interactive dashboards

## ✅ Prerequisites

Before starting, ensure you have:

- ✔️ **Windows 10/11** (for Windows Event Log analysis)
- ✔️ **Python 3.8+** installed ([Download Python](https://www.python.org/downloads/))
- ✔️ **Administrator privileges** (for live log collection)
- ✔️ **5GB free disk space** (for dependencies and analysis)

## 📦 Installation (5 Minutes)

### Step 1: Set Up Virtual Environment

Open Command Prompt or PowerShell in the project folder:

```bash
# Create virtual environment
python -m venv .venv

# Activate it (Windows)
.venv\Scripts\activate

# Activate it (Linux/Mac)
source .venv/bin/activate
```

### Step 2: Install Dependencies

```bash
# Install all required packages
pip install -r requirements.txt

# This will install:
# - Core analysis libraries (pandas, numpy)
# - GUI framework (customtkinter)
# - Visualization (matplotlib)
# - Windows log parsing (python-evtx, pywin32)
# - Network analysis (scapy, pyshark)
# - AI support (optional)
```

### Step 3: Launch the Application

**Easy Way (Recommended)**:

```bash
# Windows
run_gui.bat

# Linux/Mac
chmod +x run_gui.sh
./run_gui.sh
```

**Manual Way**:

```bash
python gui_main.py
```

## 🎯 First Time Usage

### 1. Dashboard Overview (Home)

When you first open SecureVision:

- View real-time statistics (0 events initially)
- See empty charts (will populate after first analysis)
- Check system status in bottom-left

### 2. Run Your First Log Analysis

**Option A: Analyze Live System Logs**

1. Click **"Log Analysis"** in sidebar
2. Select **"Automatic Live System Analysis"**
3. Enable **"Enable AI-Powered Analysis"** (if configured)
4. Click **"Start Analysis"**
5. Wait for completion (~30 seconds)
6. View results with severity highlighting

**Option B: Analyze a Log File**

1. Click **"Log Analysis"** in sidebar
2. **Drag & drop** a .evtx file into the upload area
   - OR click the upload area to browse
3. Select **"File-Based Analysis"**
4. Click **"Start Analysis"**
5. Results appear with threat indicators

### 3. Analyze Network Traffic

1. Click **"Network Traffic"** in sidebar
2. **Drag & drop** a .pcap file
3. File appears in "Uploaded Files" list
4. Click **"Analyze"** button next to the file
5. View protocol distribution and threats

### 4. View AI Insights

1. Click **"AI Insights"** in sidebar
2. Configure AI provider (OpenAI, Gemini, etc.)
3. View latest AI analysis
4. Check active threats panel
5. Review security recommendations

### 5. Manage Reports

1. Click **"Reports"** in sidebar
2. See all generated reports
3. Use search to find specific reports
4. Click a report to preview
5. Export or delete as needed

### 6. Configure Settings

1. Click **"Settings"** in sidebar
2. Adjust analysis thresholds
3. Change default export formats
4. Set directory locations
5. Click **"Save Settings"**

## 🎨 Interface Overview

```
┌─────────────────────────────────────────────────────────────┐
│  SecureVision Analytics                                     │
│  ┌───────────┬────────────────────────────────────────────┐│
│  │           │                                            ││
│  │ Dashboard │  📊 Status Cards, Charts, Activity Log    ││
│  │           │                                            ││
│  ├───────────┤                                            ││
│  │           │                                            ││
│  │ Log       │  📋 Upload Logs, Configure, Analyze       ││
│  │ Analysis  │      View Results with Severity            ││
│  │           │                                            ││
│  ├───────────┤                                            ││
│  │           │                                            ││
│  │ Network   │  🌐 Upload PCAP, Analyze Traffic          ││
│  │ Traffic   │      Protocol Distribution, Threats        ││
│  │           │                                            ││
│  ├───────────┤                                            ││
│  │           │                                            ││
│  │ AI        │  🤖 Configure AI, View Insights           ││
│  │ Insights  │      Active Threats, Recommendations       ││
│  │           │                                            ││
│  ├───────────┤                                            ││
│  │           │                                            ││
│  │ Reports   │  📄 Search, Preview, Export, Delete       ││
│  │           │      Organized by Type                     ││
│  │           │                                            ││
│  ├───────────┤                                            ││
│  │           │                                            ││
│  │ Settings  │  ⚙️ Configure Everything                  ││
│  │           │      Thresholds, Paths, Formats            ││
│  │           │                                            ││
│  └───────────┴────────────────────────────────────────────┘│
│  ● System Status: Ready                                    │
└─────────────────────────────────────────────────────────────┘
```

## 💡 Tips & Tricks

### Performance

- **Reduce Max Events**: Settings → Max Events to Collect → Lower value
- **Disable Unused Exports**: Settings → Uncheck formats you don't need
- **Turn Off Auto-refresh**: Settings → Auto-refresh dashboard (if not monitoring)

### Analysis

- **Use AI Wisely**: Enable AI only when you need detailed insights (saves API costs)
- **Batch Processing**: Upload multiple PCAP files, analyze them one by one
- **Failed Login Threshold**: Adjust in Settings based on your environment

### Workflow

- **Start with Dashboard**: Always check dashboard first for overview
- **Log Analysis First**: Run log analysis before PCAP for better context
- **Review AI Insights**: Check AI tab after each analysis for recommendations
- **Export Reports**: Use Reports tab to export findings in your preferred format

### Shortcuts

- **Quick Upload**: Drag files directly from Windows Explorer
- **Preview Reports**: Click any report in Reports tab to see contents
- **Stop Analysis**: Use Stop button if analysis takes too long

## 🔧 Troubleshooting

### "Permission Denied" Error

**Solution**: Run as Administrator

- Right-click `run_gui.bat` → Run as administrator

### GUI Doesn't Start

**Solution**: Check dependencies

```bash
pip install customtkinter Pillow matplotlib --upgrade
```

### Charts Not Showing

**Solution**: Reinstall matplotlib

```bash
pip uninstall matplotlib
pip install matplotlib==3.10.1
```

### Analysis Stuck

**Solution**:

1. Click "Stop Analysis" button
2. Check if Windows Event Log service is running
3. Restart the application

### No AI Analysis

**Solution**: Configure AI provider

1. Go to AI Insights tab
2. Select provider (recommend Gemini - FREE)
3. Set API key in environment variable
4. Test connection

## 🎓 Learning Path

### Beginner (Day 1)

1. Install and launch application
2. Run automatic log analysis
3. View results in dashboard
4. Export a report

### Intermediate (Day 2-3)

1. Upload and analyze custom log files
2. Analyze PCAP files
3. Configure AI provider
4. Review AI insights and recommendations
5. Customize settings

### Advanced (Week 1)

1. Adjust analysis thresholds
2. Create analysis workflows
3. Integrate AI for all analyses
4. Export and share reports
5. Schedule regular analyses

## 📚 Next Steps

1. **Configure AI** (Optional but recommended)

   - Choose provider: OpenAI, Anthropic, **Gemini** (FREE), or Ollama (local)
   - Set up API key
   - Test connection in AI Insights tab

2. **Customize Settings**

   - Adjust failed login threshold for your environment
   - Set preferred export formats
   - Configure directories

3. **Run Regular Analyses**

   - Daily: Check dashboard for anomalies
   - Weekly: Full system log analysis
   - Monthly: Review all reports and trends

4. **Explore Features**
   - Try all tabs
   - Test drag-and-drop
   - Export reports in different formats
   - Review AI recommendations

## 🆘 Need Help?

- **Documentation**: See `README_GUI.md` for detailed information
- **Console Output**: Check terminal for error messages
- **Status Bar**: Bottom-left shows current status
- **Activity Log**: Dashboard tab shows recent operations

## 🎉 You're Ready!

You now have a powerful security analysis platform at your fingertips. Start with simple log analyses and gradually explore advanced features like AI insights and network traffic analysis.

**Remember**:

- 🔒 Always run as Administrator for full features
- 💡 Enable AI for detailed insights
- 📊 Check dashboard regularly
- 📄 Export important findings

---

**SecureVision Analytics** - Making Security Analysis Simple and Powerful!
