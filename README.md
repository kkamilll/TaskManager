# 📋 TaskManager - System Zarządzania Zadaniami

Nowoczesna, pełnowymiarowa aplikacja webowa do zarządzania zadaniami, zespołem oraz raportowaniem, wybudowana w architekturze **REST API** (Node.js/Express) z reaktywnym interfejsem użytkownika (React + Vite + Tailwind CSS).

---

## 🚀 Technologie (Tech Stack)

### **Backend**
* **Node.js** & **Express.js** – Podstawa serwera REST API
* **MongoDB** & **Mongoose** – Baza danych NoSQL i modelowanie danych
* **JSON Web Token (JWT)** & **bcryptjs** – Bezpieczna autoryzacja oraz haszowanie haseł
* **Multer** – Bezpieczny przesył plików i załączników (avatary, pliki zadań)
* **ExcelJS** – Generowanie raportów i eksport zadań/użytkowników do plików Excel

### **Frontend**
* **React.js** (Vite) – Szybki i wydajny interfejs użytkownika
* **Tailwind CSS** – Nowoczesne i responsywne stylizowanie UI
* **Axios** – Komunikacja z backendowym API z automatycznymi interceptorami
* **Recharts** – Interaktywne wykresy i analityka zadań na dashboardzie

---

## 🛡️ Bezpieczeństwo i Dobra Praktyka (Security Features)

1. **Role-Based Access Control (RBAC)**: Podział na rolę `admin` oraz `user` z weryfikacją uprawnień na poziomie middleware.
2. **Ochrona plików i przesyłu**: Ścisła walidacja typów MIME (JPEG, PNG, WebP) oraz limit rozmiaru przesyłanych plików (max 5 MB) z czytelnymi błędami 400.
3. **Konfigurowalny CORS**: Domyślnie otwarty; po ustawieniu `CORS_STRICT=true` dostęp tylko z adresów podanych w `CLIENT_URL`.
4. **Odporne połączenie z bazą**: Automatyczna pętla ponownych prób (retry loop) w przypadku opóźnień DNS oraz ukrywanie danych uwierzytelniających w logach serwera (`***:***`).
5. **Ochrona sekretów**: Zmienne środowiskowe odseparowane w plikach `.env` (zabezpieczone przed trafieniem do systemu kontroli wersji Git).

---

## 📁 Struktura Projektu

```text
TASKMANAGER/
├── backend/
│   ├── config/            # Konfiguracja bazy danych (db.js)
│   ├── controllers/       # Logika biznesowa (auth, tasks, users, reports)
│   ├── middlewares/       # Middleware autoryzacji (authMiddleware) i plików (uploadMiddleware)
│   ├── models/            # Modele Mongoose (User, Task)
│   ├── routes/            # Ścieżki API (/api/auth, /api/tasks, /api/users, /api/reports)
│   ├── uploads/           # Statyczne pliki załączników i avatarów
│   ├── .env.example       # Wzorzec zmiennych środowiskowych
│   ├── package.json
│   └── server.js          # Główny plik startowy serwera
├── frontend/
│   └── Task-manager/
│       ├── src/
│       │   ├── components/  # Komponenty UI (karty, tabele, wykresy, modale)
│       │   ├── context/     # Kontekst użytkownika (UserContext)
│       │   ├── pages/       # Widoki (Dashboard Admina/Użytkownika, Zadania, Auth)
│       │   └── utils/       # Instancja Axiosa i ścieżki API (apiPaths.js)
│       ├── .env.example     # Wzorzec zmiennych środowiskowych frontendu
│       └── package.json
├── docker-compose.yml
└── README.md
```

---

## 💻 Uruchomienie Lokalnie (Local Setup)

### **1. Wymagania wstępne**
* Zainstalowany **Node.js** (v18 lub nowszy)
* Działająca instancja **MongoDB** (lokalna lub MongoDB Atlas)

---

### **2. Konfiguracja Backendu**
```bash
cd backend
npm install
```

Utwórz plik `.env` w katalogu `backend` na podstawie `.env.example`:
```env
MONGO_URI=mongodb://127.0.0.1:27017/taskmanager
JWT_SECRET=super_secret_jwt_key_123!
PORT=8000
CLIENT_URL=http://localhost:5173
ADMIN_INVITE_TOKEN=123456
```

* `CLIENT_URL` – adres(y) frontendu (kilka rozdziel przecinkami). Używane do zawężenia CORS, gdy `CORS_STRICT=true`; domyślnie API akceptuje każde źródło.
* `ADMIN_INVITE_TOKEN` – kod, który wpisany przy rejestracji nadaje rolę `admin`.

Uruchomienie serwera backendowego:
```bash
npm run dev
# lub dla wersji produkcyjnej:
npm start
```

---

### **3. Konfiguracja Frontend**
```bash
cd frontend/Task-manager
npm install
```

Utwórz plik `.env` w katalogu `frontend/Task-manager` na podstawie `.env.example`:
```env
VITE_API_URL=http://localhost:8000
```

Uruchomienie serwera deweloperskiego frontendu:
```bash
npm run dev
```
Aplikacja będzie dostępna pod adresem: `http://localhost:5173`

---

### **4. Uruchomienie przez Docker (opcjonalnie)**
Utwórz `backend/.env` (jak wyżej), a następnie z katalogu głównego:
```bash
docker compose up --build
```
Compose uruchamia też lokalną bazę MongoDB (kontener `mongo`). Aby zamiast niej użyć MongoDB Atlas, ustaw zmienną `MONGO_URI` w powłoce przed uruchomieniem.

---

## 🌐 Wdrożenie Produkcyjne (Deployment)

### **Backend (np. Render.com)**
1. Utwórz usługę **Web Service** i połącz repozytorium z GitHub.
2. Ustawienia:
   * **Root Directory**: `backend`
   * **Runtime**: `Node`
   * **Build Command**: `npm install`
   * **Start Command**: `npm start`
3. Dodaj Zmienne Środowiskowe (Environment Variables):
   * `MONGO_URI`: Adres połączenia z MongoDB Atlas
   * `JWT_SECRET`: Bezpieczny sekretny klucz JWT
   * `CLIENT_URL`: URL wdrożonego frontendu
   * `ADMIN_INVITE_TOKEN`: Kod zaproszenia dla administratorów

### **Frontend (np. Netlify / Render Static Site)**
* **Base Directory**: `frontend/Task-manager`, **Build Command**: `npm run build`, **Publish Directory**: `dist`
* Zmienna środowiskowa `VITE_API_URL` = URL wdrożonego backendu
* Plik `public/_redirects` obsługuje routing SPA

---

## 📜 Licencja
Projekt stworzony na potrzeby celów edukacyjnych i akademickich.
