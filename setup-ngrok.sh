#!/bin/bash

# Script pentru configurarea și pornirea Ngrok

echo "🌐 Configurare Ngrok pentru aplicația Beneficiar-App"
echo ""

# Verifică dacă ngrok este instalat
if ! command -v ngrok &> /dev/null; then
    echo "❌ Ngrok nu este instalat!"
    echo ""
    echo "📥 Instalează Ngrok:"
    echo "   macOS: brew install ngrok/ngrok/ngrok"
    echo "   Sau descarcă de la: https://ngrok.com/download"
    exit 1
fi

echo "✅ Ngrok este instalat"
echo ""

# Verifică dacă este configurat
if ! ngrok config check > /dev/null 2>&1; then
    echo "⚠️  Ngrok nu este configurat!"
    echo ""
    echo "📋 Pași pentru configurare:"
    echo ""
    echo "1. Creează cont gratuit la: https://dashboard.ngrok.com/signup"
    echo ""
    echo "2. După înregistrare, obține authtoken-ul:"
    echo "   https://dashboard.ngrok.com/get-started/your-authtoken"
    echo ""
    echo "3. Configurează ngrok cu authtoken-ul:"
    echo "   ngrok config add-authtoken YOUR_AUTHTOKEN_HERE"
    echo ""
    echo "4. Apoi rulează din nou acest script:"
    echo "   ./setup-ngrok.sh"
    echo ""
    exit 1
fi

echo "✅ Ngrok este configurat"
echo ""

# Oprește procesele existente
pkill -f ngrok 2>/dev/null
sleep 1

echo "🚀 Pornind ngrok pentru port 3000..."
echo ""

# Pornește ngrok
ngrok http 3000

