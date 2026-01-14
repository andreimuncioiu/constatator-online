# 🚀 Deploy Frontend pe Vercel

## Pași pentru deploy:

### 1. Conectează GitHub la Vercel

1. Mergi la [vercel.com](https://vercel.com) și loghează-te
2. Click pe **"Add New Project"**
3. Selectează repository-ul `andreimuncioiu/constatator-online`
4. Click **"Import"**

### 2. Configurează proiectul

**Root Directory:**
- Click pe **"Edit"** lângă "Root Directory"
- Selectează `frontend`
- Click **"Continue"**

**Framework Preset:**
- Selectează **"Vite"** (sau lasă-l să detecteze automat)

**Build Settings:**
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `npm install`

### 3. Variabile de mediu (opțional)

Dacă ai variabile de mediu pentru frontend:
- Click pe **"Environment Variables"**
- Adaugă:
  - `VITE_API_URL` = URL-ul backend-ului tău (ex: `https://your-backend.herokuapp.com`)

### 4. Deploy

- Click **"Deploy"**
- Așteaptă câteva minute
- Vercel va genera un URL automat (ex: `constatator-online.vercel.app`)

### 5. Configurare custom domain (opțional)

Dacă vrei domeniu propriu:
- Mergi la **Settings** → **Domains**
- Adaugă domeniul tău
- Configurează DNS-ul conform instrucțiunilor

## ⚠️ Important pentru Backend

Backend-ul trebuie să fie deployat separat și să fie accesibil public. 

**Opțiuni pentru backend:**
- **Heroku**: Deploy Node.js app
- **Railway**: Deploy simplu cu Git
- **Render**: Free tier disponibil
- **DigitalOcean**: App Platform

După deploy backend, actualizează `VITE_API_URL` în Vercel cu URL-ul backend-ului.

## 🔄 Actualizări

La fiecare push pe branch-ul `main`, Vercel va face deploy automat.

Pentru deploy manual:
```bash
git push origin main
```

