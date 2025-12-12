#!/bin/bash
echo "🎵 Setting up Music App for WSL..."

# Server Setup
echo "📦 Installing Server Dependencies..."
cd server
npm install
cd ..

# Client Setup
echo "📦 Installing Client Dependencies..."
cd client
npm install
cd ..

echo "✅ Setup Complete!"
echo "⚠️  Ensure PostgreSQL is running locally."
echo "ℹ️  Run './wsl-start.sh' to start the app."
