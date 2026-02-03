@echo off
echo ==========================================
echo Setting up Sanjeevani Emergency Response...
echo ==========================================

echo [1/4] Installing Backend Dependencies...
cd backend
pip install fastapi uvicorn python-socketio sqlalchemy pydantic
if %errorlevel% neq 0 (
    echo Failed to install backend dependencies.
    pause
    exit /b %errorlevel%
)
cd ..

echo [2/4] Installing Frontend Dependencies...
cd frontend
call npm install
if %errorlevel% neq 0 (
    echo Failed to install frontend dependencies.
    pause
    exit /b %errorlevel%
)
cd ..

echo [3/4] Starting Backend Server...
start "Sanjeevani Backend" cmd /k "cd backend && python -m uvicorn main:app --reload --port 8000 --host 0.0.0.0"

echo [4/4] Starting Frontend Server...
start "Sanjeevani Frontend" cmd /k "cd frontend && npm run dev"

echo ==========================================
echo Application Started!
echo Opening Browser...
echo ==========================================
timeout /t 5
start http://localhost:5173
