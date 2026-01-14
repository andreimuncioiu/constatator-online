#!/bin/bash

# Script pentru port forwarding - alege între ngrok sau localtunnel

echo "🌐 Port Forwarding pentru aplicația Beneficiar-App"
echo ""
echo "Alege o opțiune:"
echo "1. Ngrok (necesită cont gratuit, mai stabil)"
echo "2. LocalTunnel (fără cont, mai simplu)"
echo ""
read -p "Alegere (1 sau 2): " choice

case $choice in
  1)
    echo ""
    echo "🚀 Pornind ngrok..."
    
    # Verifică dacă ngrok este configurat
    if ! ngrok config check > /dev/null 2>&1; then
        echo ""
        echo "❌ Ngrok nu este configurat!"
        echo ""
        echo "📋 Pași pentru configurare:"
        echo "1. Creează cont la: https://dashboard.ngrok.com/signup"
        echo "2. Obține authtoken la: https://dashboard.ngrok.com/get-started/your-authtoken"
        echo "3. Rulează: ngrok config add-authtoken YOUR_TOKEN"
        echo ""
        exit 1
    fi
    
    pkill -f ngrok 2>/dev/null
    sleep 1
    
    ngrok http 3000 > /tmp/ngrok.log 2>&1 &
    NGROK_PID=$!
    
    echo "⏳ Așteptăm ca ngrok să pornească..."
    sleep 5
    
    PUBLIC_URL=$(curl -s http://127.0.0.1:4040/api/tunnels 2>/dev/null | python3 -c "import sys, json; data = json.load(sys.stdin); print(data['tunnels'][0]['public_url'] if data.get('tunnels') else '')" 2>/dev/null)
    
    if [ -z "$PUBLIC_URL" ]; then
        echo "⚠️  Nu s-a putut obține URL-ul automat."
        echo "💡 Deschide http://localhost:4040 în browser pentru a vedea URL-ul"
    else
        echo ""
        echo "✅ Ngrok este activ!"
        echo ""
        echo "🌐 URL Public: $PUBLIC_URL"
        echo ""
        echo "📋 Poți partaja acest URL cu oricine pentru a accesa aplicația."
    fi
    
    echo ""
    echo "💡 Poți vedea și gestiona tunelul la: http://localhost:4040"
    echo "🛑 Pentru a opri: pkill -f ngrok"
    ;;
    
  2)
    echo ""
    echo "🚀 Pornind LocalTunnel..."
    
    # Obține IP-ul public pentru parolă
    echo "⏳ Obținem adresa IP publică..."
    PUBLIC_IP=$(curl -s ifconfig.me 2>/dev/null || curl -s icanhazip.com 2>/dev/null || echo "")
    
    if [ -z "$PUBLIC_IP" ]; then
        echo "⚠️  Nu s-a putut obține IP-ul automat."
        echo "💡 Poți găsi IP-ul la: https://whatismyipaddress.com/"
    else
        echo "✅ IP public: $PUBLIC_IP"
        echo ""
        echo "🔑 Parola tunelului este: $PUBLIC_IP"
        echo ""
    fi
    
    # Folosim npx pentru a rula localtunnel fără instalare globală
    echo "⏳ Pornind tunelul pentru port 3000..."
    echo ""
    echo "🌐 URL-ul va apărea mai jos."
    echo ""
    echo "📋 IMPORTANT: Când accesezi URL-ul, va apărea o pagină de protecție."
    echo "   Introdu parola: $PUBLIC_IP"
    echo ""
    echo "💡 Prima rulare poate dura câteva secunde pentru a descărca localtunnel..."
    echo ""
    
    npx --yes localtunnel --port 3000
    ;;
    
  *)
    echo "❌ Alegere invalidă!"
    exit 1
    ;;
esac

