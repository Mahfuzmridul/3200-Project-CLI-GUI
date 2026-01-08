@echo off
REM SecureVision Analytics GUI Launcher for Windows
REM Run this script to start the GUI application

echo ========================================
echo SecureVision Analytics
echo AI-Powered Security Analysis Platform
echo ========================================
echo.

REM Check if virtual environment exists
if not exist ".venv" (
    echo Virtual environment not found!
    echo Please run: python -m venv .venv
    echo Then: .venv\Scripts\activate
    echo And: pip install -r requirements.txt
    pause
    exit /b 1
)

REM Activate virtual environment
echo Activating virtual environment...
call .venv\Scripts\activate.bat

REM Check if required packages are installed
python -c "import customtkinter" 2>nul
if errorlevel 1 (
    echo CustomTkinter not found! Installing GUI dependencies...
    pip install customtkinter Pillow matplotlib
)

REM Launch GUI
echo.
echo Starting SecureVision Analytics GUI...
echo.
python gui_main.py

REM If there's an error, pause to see the message
if errorlevel 1 (
    echo.
    echo ========================================
    echo Error occurred! Check the message above.
    echo ========================================
    pause
)
