#!/bin/bash
# Backend deployment script for chat-room-app
# Deploy the server portion to your preferred hosting platform

echo "=== Chat Room App Backend Deployment ==="

# Set environment variables
export NODE_ENV=production
export PORT=${PORT:-5000}
export CLIENT_URL=${CLIENT_URL:-"https://your-amplify-app.amplifyapp.com"}

# Navigate to server directory
cd server

# Install dependencies
echo "Installing dependencies..."
npm install --production

# Start the server
echo "Starting server..."
node index.js

echo "Server running on port $PORT"
echo "Client URL: $CLIENT_URL"
echo "Ready to accept WebSocket connections"