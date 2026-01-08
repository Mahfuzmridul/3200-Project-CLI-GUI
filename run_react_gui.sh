#!/bin/bash

echo "============================================================"
echo "  SecureVision Analytics - React GUI Launcher"
echo "============================================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "ERROR: Node.js is not installed!"
    echo "Please download and install Node.js from: https://nodejs.org/"
    echo ""
    exit 1
fi

echo "[1/4] Checking frontend dependencies..."
cd frontend

if [ ! -d "node_modules" ]; then
    echo "[2/4] Installing frontend dependencies..."
    npm install
else
    echo "[2/4] Dependencies already installed"
fi

echo "[3/4] Building React app..."
npm run build

cd ..

echo "[4/4] Starting Flask server..."
echo ""
echo "============================================================"
echo "  Server will start at: http://localhost:5000"
echo "  Press Ctrl+C to stop the server"
echo "============================================================"
echo ""

.venv/bin/python app.py
