@echo off
REM ============================================
REM SecureVision Analytics - GUI Launcher
REM Professional Security Analysis Platform
REM ============================================

title SecureVision Analytics

echo.
echo ========================================
echo    SecureVision Analytics v1.0
echo    AI-Powered Security Analysis
echo ========================================
echo.

REM Change to project directory
cd /d "%~dp0"

REM Check if virtual environment exists
if not exist ".venv\Scripts\python.exe" (
    echo [ERROR] Virtual environment not found!
    echo.
    echo Please set up the environment first:
    echo 1. python -m venv .venv
    echo 2. .venv\Scripts\activate
    echo 3. pip install -r requirements.txt
    echo.
    pause
    exit /b 1
)

REM Check if GUI dependencies are installed
echo Checking dependencies...
".venv\Scripts\python.exe" -c "import customtkinter" 2>nul
if errorlevel 1 (
    echo Installing GUI dependencies...
    ".venv\Scripts\python.exe" -m pip install customtkinter Pillow matplotlib --quiet
    if errorlevel 1 (
        echo [ERROR] Failed to install dependencies!
        pause
        exit /b 1
    )
    echo Dependencies installed successfully!
)

REM Launch the GUI
echo.
echo Starting SecureVision Analytics...
echo.
echo ========================================
echo.
echo The GUI window should open shortly...
echo If the window doesn't appear, check for
echo errors below.
echo.
echo To close: Close the GUI window or press
echo Ctrl+C in this terminal
echo.
echo ========================================
echo.

REM Run the GUI application
".venv\Scripts\python.exe" gui_main.py

REM Handle exit
if errorlevel 1 (
    echo.
    echo ========================================
    echo [ERROR] Application closed with errors
    echo ========================================
    echo.
    pause
) else (
    echo.
    echo ========================================
    echo Application closed successfully
    echo ========================================
    echo.
)
