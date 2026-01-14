#!/bin/bash

# Script pentru a reporni aplicațiile și tunelul

echo "🛑 Oprim procesele existente..."
pkill -f "vite|localtunnel|lt --port" 2>/dev/null
sleep 2

echo ""
echo "🚀 Pornind backend..."
cd backend
npm run dev > /tmp/backend.log 2>&1 &
BACKEND_PID=$!
echo "Backend PID: $BACKEND_PID"

echo ""
echo "⏳ Așteptăm ca backend-ul să pornească..."
sleep 3

echo ""
echo "🚀 Pornind frontend..."
cd ../frontend
npm run dev > /tmp/frontend.log 2>&1 &
FRONTEND_PID=$!
echo "Frontend PID: $FRONTEND_PID"

echo ""
echo "⏳ Așteptăm ca frontend-ul să pornească..."
sleep 5

echo ""
echo "🌐 Pornind LocalTunnel..."
PUBLIC_IP=$(curl -s ifconfig.me 2>/dev/null || curl -s icanhazip.com 2>/dev/null || echo "")

if [ -n "$PUBLIC_IP" ]; then
    echo "✅ IP public: $PUBLIC_IP"
    echo "🔑 Parola tunelului: $PUBLIC_IP"
    echo ""
fi

echo "⏳ Generând URL public..."
npx --yes localtunnel --port 3000

