# Setup Ngrok pentru Port Forwarding

## Pași pentru configurare:

1. **Creează un cont gratuit la ngrok:**
   - Mergi la: https://dashboard.ngrok.com/signup
   - Creează un cont gratuit

2. **Obține authtoken-ul:**
   - După înregistrare, mergi la: https://dashboard.ngrok.com/get-started/your-authtoken
   - Copiază authtoken-ul

3. **Configurează ngrok:**
   ```bash
   ngrok config add-authtoken YOUR_AUTHTOKEN_HERE
   ```

4. **Pornește ngrok:**
   ```bash
   ./start-ngrok.sh
   ```
   
   Sau manual:
   ```bash
   ngrok http 3000
   ```

5. **Obține URL-ul public:**
   - Deschide în browser: http://localhost:4040
   - Sau folosește scriptul care va afișa automat URL-ul

## Alternativă: LocalTunnel (mai simplu, fără cont)

Dacă nu vrei să creezi cont la ngrok, poți folosi LocalTunnel:

```bash
# Instalează localtunnel
npm install -g localtunnel

# Pornește tunelul
lt --port 3000
```

Va afișa un URL de tipul: `https://xxxxx.loca.lt`

