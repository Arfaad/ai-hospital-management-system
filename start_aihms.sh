#!/bin/bash
echo "===================================================="
echo "Starting AI Hospital Management System (AI HMS)..."
echo "===================================================="

cd backend && python -m uvicorn app.main:app --reload &
cd frontend && npm run dev &

echo ""
echo "Both servers are starting in the background!"
echo "Frontend: http://localhost:5173"
echo "Backend API Docs: http://localhost:8000/docs"
echo "===================================================="
wait
