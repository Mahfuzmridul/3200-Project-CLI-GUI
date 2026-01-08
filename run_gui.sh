#!/bin/bash
# SecureVision Analytics GUI Launcher for Linux/Mac
# Run this script to start the GUI application

echo "========================================"
echo "SecureVision Analytics"
echo "AI-Powered Security Analysis Platform"
echo "========================================"
echo

# Check if virtual environment exists
if [ ! -d ".venv" ]; then
    echo "Virtual environment not found!"
    echo "Please run: python3 -m venv .venv"
    echo "Then: source .venv/bin/activate"
    echo "And: pip install -r requirements.txt"
    exit 1
fi

# Activate virtual environment
echo "Activating virtual environment..."
source .venv/bin/activate

# Check if required packages are installed
python -c "import customtkinter" 2>/dev/null
if [ $? -ne 0 ]; then
    echo "CustomTkinter not found! Installing GUI dependencies..."
    pip install customtkinter Pillow matplotlib
fi

# Launch GUI
echo
echo "Starting SecureVision Analytics GUI..."
echo
python gui_main.py

# If there's an error, wait for user input
if [ $? -ne 0 ]; then
    echo
    echo "========================================"
    echo "Error occurred! Check the message above."
    echo "========================================"
    read -p "Press Enter to continue..."
fi
