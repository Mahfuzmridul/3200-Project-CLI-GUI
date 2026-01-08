# SecureVision Analytics - Modern GUI Application

## 🎨 Overview

SecureVision Analytics is a professional, AI-powered security analysis platform with a modern graphical user interface. It provides comprehensive Windows Event Log and Network Traffic analysis with real-time threat detection and AI-driven insights.

## ✨ Features

### Modern GUI Interface

- **Dark Mode Design**: Sleek, professional dark theme optimized for extended use
- **Tabbed Navigation**: Intuitive sidebar navigation with 6 main sections
- **Real-time Dashboard**: Live metrics, interactive charts, and activity monitoring
- **Drag & Drop**: Easy file upload with drag-and-drop support
- **Progress Indicators**: Visual feedback for all operations
- **Responsive Design**: Adapts to different screen sizes and resolutions

### Core Capabilities

1. **Dashboard Tab**

   - Real-time statistics (events, alerts, anomalies, reports)
   - Interactive pie charts for event distribution
   - Timeline graphs for severity tracking
   - Recent activity log
   - Auto-refresh every 5 seconds

2. **Log Analysis Tab**

   - Drag-and-drop file upload (.evtx, .csv, .json)
   - Automatic live system analysis
   - File-based analysis with validation
   - Threaded analysis (non-blocking UI)
   - Real-time progress tracking
   - Severity-based result highlighting
   - Export options (JSON, CSV, HTML, TXT)

3. **Network Traffic Tab**

   - PCAP file management (.pcap, .pcapng)
   - File upload with size validation
   - Protocol distribution analysis
   - Security threat detection
   - Batch file processing
   - AI-powered network insights

4. **AI Insights Tab**

   - Multi-provider AI support (OpenAI, Anthropic, Gemini, Ollama)
   - Model selection and configuration
   - Temperature control for AI creativity
   - Latest analysis display
   - Active threats panel with severity indicators
   - Security recommendations
   - Connection testing

5. **Reports Tab**

   - Unified report management
   - Search and filter functionality
   - Report preview with syntax highlighting
   - Export to custom locations
   - Delete reports with confirmation
   - Sort by date, type, and name
   - Categorized view (Log/PCAP/AI)

6. **Settings Tab**
   - Theme selection (Dark/Light/System)
   - Analysis configuration
   - Directory customization
   - Default export formats
   - Auto-refresh settings
   - Notification preferences
   - About information

### Technical Features

- **Threading**: All analysis runs in background threads
- **Non-blocking UI**: Smooth, responsive interface
- **Error Handling**: Friendly error messages and validation
- **Status Bar**: Real-time status updates
- **Activity Logging**: Track all user actions
- **Modular Architecture**: Clean separation of concerns
- **Backend Integration**: Seamless integration with existing analysis modules

## 🚀 Installation

### Prerequisites

- Windows 10/11 (for Windows Event Log analysis)
- Python 3.8 or higher
- Administrator privileges (for live log collection)

### Setup Steps

1. **Clone or download the repository**

2. **Create virtual environment**:

   ```bash
   python -m venv .venv
   ```

3. **Activate virtual environment**:

   - Windows: `.venv\Scripts\activate`
   - Linux/Mac: `source .venv/bin/activate`

4. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

## 🎯 Usage

### Starting the GUI

**Windows**:

```bash
run_gui.bat
```

**Linux/Mac**:

```bash
chmod +x run_gui.sh
./run_gui.sh
```

**Or manually**:

```bash
python gui_main.py
```

### First Time Setup

1. **Launch the application** - The GUI will open automatically
2. **Configure AI (Optional)** - Go to AI Insights tab to set up your AI provider
3. **Set Preferences** - Visit Settings tab to customize behavior
4. **Start Analysis** - Choose Log Analysis or Network Traffic tab

### Workflow Examples

**Analyze Windows Event Logs**:

1. Go to "Log Analysis" tab
2. Select "Automatic Live System Analysis"
3. Enable AI analysis (optional)
4. Click "Start Analysis"
5. View results in real-time
6. Check Reports tab for generated reports

**Analyze PCAP Files**:

1. Go to "Network Traffic" tab
2. Drag and drop a .pcap file OR click to browse
3. File appears in uploaded files list
4. Click "Analyze" button next to the file
5. View protocol distribution and threats
6. AI insights provided automatically

**Review AI Insights**:

1. Go to "AI Insights" tab
2. View latest AI analysis
3. Check active threats panel
4. Review security recommendations
5. Test AI connection if needed

**Manage Reports**:

1. Go to "Reports" tab
2. Use search to find specific reports
3. Filter by type (Log/PCAP/AI)
4. Click a report to preview
5. Export or delete as needed

## 🏗️ Architecture

### Project Structure

```
merged_analyzer/
├── gui_main.py                 # Main GUI application entry point
├── gui_modules/                # GUI components package
│   ├── __init__.py
│   ├── app_controller.py       # Backend integration controller
│   ├── styles.py               # Theme and styling constants
│   ├── widgets.py              # Reusable custom widgets
│   ├── dashboard_tab.py        # Dashboard implementation
│   ├── log_analysis_tab.py     # Log analysis interface
│   ├── pcap_analysis_tab.py    # Network traffic interface
│   ├── ai_insights_tab.py      # AI insights interface
│   ├── reports_tab.py          # Report management
│   └── settings_tab.py         # Settings interface
├── modules/                    # Backend logic (unchanged)
│   ├── analyzer.py
│   ├── ai_analyzer.py
│   ├── log_collector.py
│   ├── file_parser.py
│   ├── pcap_analyzer.py
│   ├── report_manager.py
│   └── utils.py
├── config.py                   # Configuration file
├── requirements.txt            # Python dependencies
├── run_gui.bat                # Windows launcher
├── run_gui.sh                 # Linux/Mac launcher
└── README_GUI.md              # This file
```

### Design Patterns

- **MVC Architecture**: Model (backend), View (GUI tabs), Controller (AppController)
- **Observer Pattern**: Dashboard auto-refresh and status updates
- **Factory Pattern**: Tab creation and management
- **Singleton Pattern**: Single AppController instance

### Key Components

1. **AppController** (`app_controller.py`)

   - Bridges GUI and backend modules
   - Manages application state
   - Handles all backend operations
   - Thread-safe operations

2. **Styles** (`styles.py`)

   - Color palette definition
   - Font configurations
   - Size constants
   - Icon mappings
   - Gradient color generation

3. **Widgets** (`widgets.py`)

   - StatusCard: Metric display cards
   - GradientButton: Custom styled buttons
   - DragDropFrame: File upload area
   - ProgressPanel: Progress indicator
   - ScrollableResultsFrame: Results display
   - SearchBar: Search functionality
   - InfoPanel: Expandable information

4. **Tab Classes**
   - Each tab is a self-contained CTkFrame
   - Lazy loading for performance
   - Independent state management
   - Threaded operations

## 🎨 Customization

### Changing Colors

Edit `gui_modules/styles.py`:

```python
COLORS = {
    'bg_primary': '#0A0E27',      # Main background
    'accent_blue': '#00D9FF',      # Primary accent
    'accent_purple': '#B537F2',    # Secondary accent
    # ... modify as needed
}
```

### Adding New Features

1. Create new tab in `gui_modules/new_tab.py`
2. Inherit from `ctk.CTkFrame`
3. Implement UI in `__init__`
4. Add navigation in `gui_main.py`
5. Update controller if needed

### Modifying Existing Backend

The GUI uses the existing backend modules without modification. All backend logic remains in the `modules/` directory and is accessed through `AppController`.

## 🔧 Troubleshooting

### Common Issues

**"customtkinter not found"**

```bash
pip install customtkinter
```

**"Permission denied" on analysis**

- Run as Administrator (Windows)
- Use `sudo` (Linux/Mac)

**GUI doesn't start**

1. Check Python version: `python --version` (need 3.8+)
2. Verify virtual environment is activated
3. Reinstall dependencies: `pip install -r requirements.txt --force-reinstall`

**Analysis gets stuck**

- Click "Stop Analysis" button
- Check Windows Event Log service is running
- Verify file permissions

**Charts not displaying**

```bash
pip install matplotlib --upgrade
```

**Drag-and-drop not working**

- Use "Browse" button as fallback
- Check file permissions
- Verify file format is supported

## 📊 Performance Tips

1. **Dashboard Auto-refresh**: Disable in Settings if not needed
2. **Max Events**: Reduce in Settings for faster analysis
3. **Export Formats**: Disable unused formats in Settings
4. **AI Analysis**: Disable if not required for faster processing
5. **Large PCAP Files**: Split into smaller files before analysis

## 🔐 Security Notes

- GUI requires same permissions as CLI version
- AI API keys stored in environment variables
- Reports contain sensitive data - secure accordingly
- No data sent externally except to configured AI providers
- All analysis performed locally

## 📝 Development Notes

### Adding Custom Widgets

```python
from gui_modules.widgets import CustomWidget
from gui_modules.styles import COLORS, FONTS

class MyWidget(ctk.CTkFrame):
    def __init__(self, parent, **kwargs):
        super().__init__(parent, fg_color=COLORS['bg_tertiary'], **kwargs)
        # Your widget code
```

### Threading Guidelines

```python
import threading

def long_running_task():
    # Do work
    result = heavy_computation()

    # Update UI from thread
    self.after(0, self.update_ui, result)

thread = threading.Thread(target=long_running_task, daemon=True)
thread.start()
```

## 🆘 Support

For issues or questions:

1. Check this README
2. Review existing issues
3. Check console output for errors
4. Verify all dependencies installed

## 📜 License

Same license as the main project.

## 🙏 Credits

Built with:

- CustomTkinter - Modern UI framework
- Matplotlib - Chart visualization
- Existing backend modules - Analysis engine

---

**SecureVision Analytics** - Professional Security Analysis Made Simple
