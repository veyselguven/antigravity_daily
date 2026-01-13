# Günlük Tutma Web Uygulaması

Modern bir günlük tutma web uygulaması. Kullanıcılar kayıt olup giriş yapabilir ve kendi günlüklerini yönetebilir.

## Teknoloji Stack

### Frontend
- React 18+ (Vite)
- React Router
- Zustand (State Management)
- Axios (API İstekleri)
- React Hook Form (Form Yönetimi)
- Tailwind CSS (Stil)
- date-fns (Tarih Formatlama)

### Backend
- Node.js + Express
- PostgreSQL
- JWT Authentication
- bcrypt (Şifre Hashleme)

## Kurulum

### Gereksinimler
- Node.js (v18 veya üzeri)
- PostgreSQL
- npm veya yarn

### Backend Kurulumu

1. Backend dizinine gidin:
```bash
cd backend
```

2. Bağımlılıkları yükleyin:
```bash
npm install
```

3. PostgreSQL veritabanını oluşturun:
```sql
CREATE DATABASE gunluk_db;
```

4. Veritabanı şemasını çalıştırın:
```bash
psql -U postgres -d gunluk_db -f database/schema.sql
```

5. `.env` dosyası oluşturun (`backend/.env.example` dosyasını kopyalayın):
```env
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=gunluk_db
DB_USER=postgres
DB_PASSWORD=your_password
JWT_SECRET=your-secret-key-change-this-in-production
JWT_EXPIRES_IN=7d
```

6. Backend'i başlatın:
```bash
npm start
# veya geliştirme modu için:
npm run dev
```

### Frontend Kurulumu

1. Frontend dizinine gidin:
```bash
cd frontend
```

2. Bağımlılıkları yükleyin:
```bash
npm install
```

3. `.env` dosyası oluşturun (opsiyonel, varsayılan değerler kullanılır):
```env
VITE_API_URL=http://localhost:5000/api
```

4. Frontend'i başlatın:
```bash
npm run dev
```

## Kullanım

1. Backend ve frontend'i ayrı terminal'lerde çalıştırın
2. Tarayıcıda `http://localhost:5173` adresine gidin (Vite varsayılan portu)
3. Yeni bir hesap oluşturun veya mevcut hesapla giriş yapın
4. Günlüklerinizi yazın, düzenleyin ve yönetin

## Özellikler

- ✅ Kullanıcı kaydı ve girişi
- ✅ JWT tabanlı kimlik doğrulama
- ✅ Günlük oluşturma, düzenleme ve silme
- ✅ Günlük listeleme
- ✅ Modern ve responsive UI
- ✅ Form validasyonu
- ✅ Error handling

## Proje Yapısı

```
cursor_1/
├── backend/
│   ├── src/
│   │   ├── config/          # Veritabanı konfigürasyonu
│   │   ├── controllers/     # Controller fonksiyonları
│   │   ├── middleware/      # Middleware'ler
│   │   ├── models/          # Veritabanı modelleri
│   │   ├── routes/          # API route'ları
│   │   └── server.js        # Ana server dosyası
│   ├── database/            # Veritabanı şeması
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/      # React bileşenleri
│   │   ├── pages/           # Sayfa bileşenleri
│   │   ├── services/        # API servisleri
│   │   ├── store/           # Zustand store'ları
│   │   └── App.jsx
│   └── package.json
└── README.md
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Kullanıcı kaydı
- `POST /api/auth/login` - Giriş
- `GET /api/auth/me` - Mevcut kullanıcı bilgisi

### Entries
- `GET /api/entries` - Tüm günlükleri getir
- `GET /api/entries/:id` - Belirli bir günlüğü getir
- `POST /api/entries` - Yeni günlük oluştur
- `PUT /api/entries/:id` - Günlük güncelle
- `DELETE /api/entries/:id` - Günlük sil

## Lisans

ISC
