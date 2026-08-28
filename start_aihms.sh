#!/bin/bash
echo "===================================================="
echo "Starting AI Hospital Management System (AI HMS)..."
echo "===================================================="

DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"

# Backend setup
cd "$DIR/backend"
if [ ! -f .env ] && [ -f .env.example ]; then
    echo "Creating backend/.env from .env.example..."
    cp .env.example .env
fi
if ! python3 -c "import fastapi, uvicorn, sqlalchemy, psycopg2" &>/dev/null; then
    echo "Installing missing backend dependencies..."
    pip3 install -r requirements.txt
fi

# Frontend setup
cd "$DIR/frontend"
if [ ! -d "node_modules" ]; then
    echo "Installing frontend dependencies..."
    npm install
fi

# Start servers
cd "$DIR/backend" && python3 -m uvicorn app.main:app --port 8000 --reload &
BACKEND_PID=$!

cd "$DIR/frontend" && npm run dev &
FRONTEND_PID=$!

echo ""
echo "Both servers are starting in the background!"
echo "Frontend: http://localhost:5173"
echo "Backend API Docs: http://localhost:8000/docs"
echo "===================================================="
wait $BACKEND_PID $FRONTEND_PID
