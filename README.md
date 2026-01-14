# Constatator Online - Certificat Beneficiar Real

Aplicație web pentru eliberarea certificatelor beneficiar real din Registrul Comerțului Online.

## 🚀 Tehnologii

- **Frontend**: React + TypeScript + Vite + Tailwind CSS
- **Backend**: Node.js + Express + TypeScript
- **Database**: MySQL
- **Payment**: Netopia Payments

## 📋 Cerințe

- Node.js 18+
- MySQL 8+
- npm sau yarn

## 🔧 Instalare

### Backend

```bash
cd backend
npm install
cp .env.example .env
# Completează variabilele de mediu în .env
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## 🌐 Deploy pe Vercel

### Frontend

1. Conectează repository-ul GitHub la Vercel
2. Selectează folder-ul `frontend` ca root directory
3. Configurează build settings:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`
4. Adaugă variabile de mediu (dacă e necesar):
   - `VITE_API_URL` - URL-ul backend-ului (ex: `https://your-backend.herokuapp.com`)

### Backend

Backend-ul poate fi deployat pe:
- Heroku
- Railway
- Render
- DigitalOcean App Platform

## 📝 Variabile de mediu

Vezi `env.txt` pentru lista completă de variabile de mediu necesare.

## 🔐 Securitate

- Nu comiteți fișiere `.env` sau chei private
- Cheile Netopia trebuie să fie în `backend/src/keys/`
- Certificatul public Netopia trebuie descărcat din contul Netopia

## 📄 Licență

Proprietate privată - OPENCODE SRL
