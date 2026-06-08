@echo off
REM ProShop E-Commerce Platform - Startup Script
REM This script will start both backend and frontend servers

echo.
echo ================================================
echo   ProShop E-Commerce Platform - Startup
echo ================================================
echo.

REM Check if MongoDB is running
echo Checking MongoDB connection...
mongosh --eval "db.adminCommand('ping')" >nul 2>&1
if errorlevel 1 (
    echo WARNING: MongoDB might not be running
    echo Start MongoDB with: mongod
    echo Or use MongoDB Atlas cloud database
    echo.
)

REM Install dependencies
echo Installing backend dependencies...
cd /d "%~dp0"
npm install --silent

echo Installing frontend dependencies...
cd frontend
npm install --silent
cd ..

echo.
echo ================================================
echo   Starting ProShop Application
echo ================================================
echo.
echo IMPORTANT: Open 2 new PowerShell/CMD windows and run:
echo.
echo Window 1 (Backend Server on Port 5000):
echo   cd c:\Users\f2022266378.IPC\Desktop\ecommerce-platform
echo   npm run dev
echo.
echo Window 2 (Frontend Server on Port 5173):
echo   cd c:\Users\f2022266378.IPC\Desktop\ecommerce-platform
echo   npm run client
echo.
echo Then open browser: http://localhost:5173
echo.
echo ================================================
pause
