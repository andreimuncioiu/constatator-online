#!/bin/bash

# Script pentru a porni ngrok și a obține URL-ul public

echo "🚀 Pornind ngrok pentru port 3000..."
echo ""

# Oprește orice instanță existentă de ngrok
pkill -f ngrok 2>/dev/null
sleep 1

# Pornește ngrok în background
ngrok http 3000 > /tmp/ngrok.log 2>&1 &
NGROK_PID=$!

echo "⏳ Așteptăm ca ngrok să pornească..."
sleep 5

# Obține URL-ul public
PUBLIC_URL=$(curl -s http://127.0.0.1:4040/api/tunnels 2>/dev/null | python3 -c "import sys, json; data = json.load(sys.stdin); print(data['tunnels'][0]['public_url'] if data.get('tunnels') else '')" 2>/dev/null)

if [ -z "$PUBLIC_URL" ]; then
    echo "❌ Nu s-a putut obține URL-ul. Verifică manual la: http://localhost:4040"
    echo "📋 Log-uri: cat /tmp/ngrok.log"
    echo ""
    echo "💡 Alternativă: Deschide http://localhost:4040 în browser pentru a vedea URL-ul"
else
    echo "✅ Ngrok este activ!"
    echo ""
    echo "🌐 URL Public: $PUBLIC_URL"
    echo ""
    echo "📋 Poți partaja acest URL cu oricine pentru a accesa aplicația."
    echo "🛑 Pentru a opri ngrok, rulează: pkill -f ngrok"
    echo ""
    echo "💡 Poți vedea și gestiona tunelul la: http://localhost:4040"
fi

echo ""
echo "Ngrok rulează în background (PID: $NGROK_PID)"
echo "Pentru a opri: pkill -f ngrok"

