# SecureVision Analytics - React GUI

## 🚀 Quick Start

### Prerequisites

- Python 3.8+ (already installed with virtual environment)
- Node.js 16+ and npm (download from https://nodejs.org/)

### Installation

1. **Install Frontend Dependencies**

```bash
cd frontend
npm install
```

2. **Install Backend Dependencies** (if not already done)

```bash
pip install flask flask-cors
```

### Running the Application

#### Option 1: Development Mode (Recommended for development)

Run frontend and backend separately:

**Terminal 1 - Backend:**

```bash
python app.py
```

**Terminal 2 - Frontend:**

```bash
cd frontend
npm start
```

The React app will open at `http://localhost:3000` and proxy API calls to Flask on port 5000.

#### Option 2: Production Mode

Build and serve from Flask:

```bash
cd frontend
npm run build
cd ..
python app.py
```

Then open `http://localhost:5000` in your browser.

### Quick Run Scripts

**Windows:**

```cmd
run_react_gui.bat
```

**Linux/Mac:**

```bash
./run_react_gui.sh
```

## 🎨 Features

- **Beautiful Modern UI** - Gradient backgrounds, smooth animations, responsive design
- **Real-time Dashboard** - Live statistics with animated stat cards
- **Log Analysis** - Upload EVTX, CSV, JSON files with AI-powered analysis
- **Network Traffic** - PCAP file upload and analysis
- **Reports Management** - Search, filter, download, delete reports
- **AI Integration** - Configurable AI providers (OpenAI, Anthropic, Gemini)
- **Responsive Design** - Works on desktop, tablet, and mobile

## 🛠️ Technology Stack

- **Frontend:** React 18, CSS3, Modern JavaScript
- **Backend:** Flask, Python
- **State Management:** React Hooks (useState, useEffect)
- **API Communication:** Fetch API
- **Styling:** Custom CSS with gradients and animations

## 📁 Project Structure

```
merged_analyzer/
├── app.py                 # Flask backend API
├── frontend/
│   ├── src/
│   │   ├── App.js        # Main app component
│   │   ├── components/   # React components
│   │   │   ├── Dashboard.js
│   │   │   ├── LogAnalysis.js
│   │   │   ├── NetworkTraffic.js
│   │   │   └── Reports.js
│   │   └── *.css         # Component styles
│   ├── public/
│   └── package.json
└── modules/              # Python backend modules
```

## 🔧 Configuration

### AI Providers

Set environment variables:

- `OPENAI_API_KEY` for OpenAI (GPT)
- `ANTHROPIC_API_KEY` for Anthropic (Claude)
- `GOOGLE_API_KEY` for Google (Gemini - FREE)

### Directories

- Reports: `./reports/`
- Uploads: `./upload/`
- User Logs: `./user_logs/`

## 🎯 Usage

1. **Dashboard Tab** - View real-time statistics and system information
2. **Log Analysis Tab** - Upload log files or run automatic system analysis
3. **Network Traffic Tab** - Upload PCAP files and analyze network traffic
4. **Reports Tab** - Browse, search, and manage generated reports

## 🐛 Troubleshooting

**Node.js not found:**
Download and install from https://nodejs.org/

**Port 3000 or 5000 already in use:**
Change ports in package.json (proxy) or app.py

**Module not found errors:**
Run `npm install` in frontend directory

## 📝 License

© 2025 SecureVision Analytics
