# 🚀 Ghid Rapid: Ngrok Setup

## De ce Ngrok?

- ✅ **Mai rapid** - conexiuni mai stabile
- ✅ **Fără parolă** - acces direct, fără pagină de protecție
- ✅ **Mai stabil** - serviciu profesional
- ✅ **Dashboard** - poți vedea toate request-urile în timp real

## Pași Rapizi:

### 1. Creează cont gratuit (30 secunde)
   - Mergi la: https://dashboard.ngrok.com/signup
   - Completează formularul (email + parolă)
   - Confirmă email-ul

### 2. Obține authtoken (10 secunde)
   - După login, mergi la: https://dashboard.ngrok.com/get-started/your-authtoken
   - Copiază authtoken-ul (arată ca: `2abc123def456ghi789jkl012mno345pqr678stu901vwx234yz`)

### 3. Configurează ngrok (5 secunde)
   ```bash
   ngrok config add-authtoken PASTE_YOUR_TOKEN_HERE
   ```
   Înlocuiește `PASTE_YOUR_TOKEN_HERE` cu token-ul tău copiat.

### 4. Pornește tunelul
   ```bash
   ./setup-ngrok.sh
   ```
   
   Sau manual:
   ```bash
   ngrok http 3000
   ```

### 5. Obține URL-ul public
   - În terminal vei vedea ceva de genul:
     ```
     Forwarding   https://abc123.ngrok-free.app -> http://localhost:3000
     ```
   - Sau deschide în browser: http://localhost:4040 pentru dashboard

## ✅ Gata!

Acum poți partaja URL-ul `https://abc123.ngrok-free.app` cu oricine!

**Notă:** URL-ul se schimbă la fiecare pornire a ngrok. Pentru URL permanent, folosește planul paid.

