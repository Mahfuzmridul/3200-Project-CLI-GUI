@echo off
echo ============================================================
echo   SecureVision Analytics - React GUI Launcher
echo ============================================================
echo.

:: Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Node.js is not installed!
    echo Please download and install Node.js from: https://nodejs.org/
    echo.
    pause
    exit /b 1
)

echo [1/4] Checking frontend dependencies...
cd frontend

if not exist "node_modules" (
    echo [2/4] Installing frontend dependencies...
    call npm install
) else (
    echo [2/4] Dependencies already installed
)

echo [3/4] Building React app...
call npm run build

cd ..

echo [4/4] Starting Flask server...
echo.
echo ============================================================
echo   Server will start at: http://localhost:5000
echo   Press Ctrl+C to stop the server
echo ============================================================
echo.

".venv\Scripts\python.exe" app.py
