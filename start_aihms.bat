@echo off
title AI Hospital Management System
echo ====================================================
echo Starting AI Hospital Management System (AI HMS)...
echo ====================================================

echo Starting Backend Server on http://localhost:8000...
start cmd /k "cd backend && python -m uvicorn app.main:app --reload"

echo Starting Frontend Server on http://localhost:5173...
start cmd /k "cd frontend && npm run dev"

echo.
echo Both servers are launching!
echo Frontend: http://localhost:5173
echo Backend API Docs: http://localhost:8000/docs
echo ====================================================
