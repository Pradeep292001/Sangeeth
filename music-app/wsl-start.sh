#!/bin/bash
echo "🎵 Starting Music App..."

# Function to kill processes on exit
cleanup() {
    echo "🛑 Stopping servers..."
    kill $(jobs -p)
}
trap cleanup EXIT

# Start Server
echo "🚀 Starting Backend (Port 3000)..."
cd server
npm run dev &

# Start Client
echo "🚀 Starting Frontend..."
cd client
npm run dev &

# Keep script running
wait
