# دليل التكامل الكامل 🔗

هذا الدليل يشرح كيفية جعل Frontend و Backend متكاملين بنسبة 100%.

---

## معلومات سريعة

```
┌────────────────────────────────────────┐
│        المشروع متكامل الآن! ✅         │
├────────────────────────────────────────┤
│ Frontend: Next.js 16 + React 19        │
│ Backend: Node.js + Express             │
│ Database: PostgreSQL                   │
│ API Client: Automatic with library     │
│ Deployment: Vercel + Railway/Docker    │
└────────────────────────────────────────┘
```

---

## البنية الحالية

```
/vercel/share/v0-project/
├── package.json (Root - Monorepo)
├── vercel.json (Vercel Config)
├── docker-compose.yml (Docker Compose)
│
├── Backend_diyafa-main/
│   ├── src/
│   ├── package.json
│   ├── Dockerfile
│   └── .dockerignore
│
├── frontend/
│   ├── app/
│   ├── components/
│   ├── lib/
│   │   └── api.ts (🆕 API Client)
│   ├── .env.local (متغيرات البيئة)
│   ├── package.json
│   ├── next.config.ts (محسّن)
│   ├── Dockerfile
│   └── .dockerignore
│
└── Documentation/
    ├── VERCEL_DEPLOYMENT.md (🆕)
    ├── INTEGRATION_GUIDE.md (هذا الملف)
    ├── NODE_MODULES_EXPLANATION.md (🆕)
    └── ...
```

---

## الملفات الجديدة المضافة

### 1. **root/package.json** (Monorepo)
```json
{
  "workspaces": ["backend", "frontend"]
}
```
يسمح بتشغيل جميع المشاريع من أمر واحد.

### 2. **vercel.json** (Vercel Config)
```json
{
  "buildCommand": "cd frontend && npm run build",
  "outputDirectory": "frontend/.next"
}
```
يخبر Vercel كيفية بناء ونشر المشروع.

### 3. **frontend/lib/api.ts** (API Client)
مكتبة متقدمة للتواصل مع Backend:
```typescript
import { api, endpoints } from '@/lib/api';

// الاستخدام:
const { success, data } = await api.get(endpoints.establishments.list);
```

### 4. **docker-compose.yml** (Docker Orchestration)
يشغل Database + Backend + Frontend معاً:
```bash
docker-compose up -d
```

---

## التكامل خطوة بخطوة

### الخطوة 1: تثبيت المتطلبات

```bash
cd /vercel/share/v0-project

# تثبيت Backend
cd Backend_diyafa-main
npm install

# تثبيت Frontend
cd ../frontend
npm install
```

### الخطوة 2: إعداد المتغيرات

**Backend (.env):**
```bash
cd Backend_diyafa-main
cat > .env << EOF
NODE_ENV=development
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=password
DB_NAME=diyafa
JWT_SECRET=your-secret-key
PORT=5000
CORS_ORIGIN=http://localhost:3000
EOF
```

**Frontend (.env.local):**
```bash
cd ../frontend
cat > .env.local << EOF
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_BACKEND_URL=http://localhost:5000
EOF
```

### الخطوة 3: تشغيل المشروع

#### الطريقة 1: تشغيل يدوي (Terminal منفصلة)

```bash
# Terminal 1: Backend
cd Backend_diyafa-main
npm run dev
# متاح على: http://localhost:5000

# Terminal 2: Frontend
cd frontend
npm run dev
# متاح على: http://localhost:3000
```

#### الطريقة 2: استخدام Docker Compose (موصى به)

```bash
# تشغيل الكل معاً
docker-compose up -d

# أو مع Logs
docker-compose up

# إيقاف
docker-compose down
```

---

## استخدام API Client

### الإعداد في المكونات

```typescript
'use client';

import { api, endpoints } from '@/lib/api';
import { useEffect, useState } from 'react';

export default function EstablishmentsList() {
  const [establishments, setEstablishments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEstablishments = async () => {
      const result = await api.get(endpoints.establishments.list);
      if (result.success) {
        setEstablishments(result.data);
      }
      setLoading(false);
    };
    
    fetchEstablishments();
  }, []);

  if (loading) return <p>جارٍ التحميل...</p>;

  return (
    <div>
      {establishments.map((est) => (
        <div key={est.id}>{est.name}</div>
      ))}
    </div>
  );
}
```

### جميع Endpoints المتاحة

```typescript
// Authentication
api.post(endpoints.auth.login, { email, password })
api.post(endpoints.auth.register, { name, email, password })
api.get(endpoints.auth.profile)

// Establishments
api.get(endpoints.establishments.list)
api.get(endpoints.establishments.search, { params: { city: 'Algiers' } })
api.get(endpoints.establishments.detail('123'))
api.post(endpoints.establishments.create, establishmentData)

// Reservations
api.get(endpoints.reservations.list)
api.post(endpoints.reservations.create, reservationData)
api.get(endpoints.reservations.detail('123'))
api.patch(endpoints.reservations.update('123'), updateData)

// Reviews
api.get(endpoints.reviews.list('est-id'))
api.post(endpoints.reviews.create, reviewData)
```

---

## اختبار التكامل

### 1. اختبر الاتصال

```bash
# من Browser Console:
fetch('http://localhost:5000/api/establishments')
  .then(r => r.json())
  .then(d => console.log(d))
```

### 2. اختبر التسجيل

```bash
# من Frontend
1. اذهب إلى http://localhost:3000/register
2. أكمل النموذج
3. تحقق من Backend Logs
4. يجب أن ترى الرسالة في السجل
```

### 3. اختبر الحجوزات

```bash
# 1. سجل الدخول
# 2. ابحث عن فندق
# 3. حجز غرفة
# 4. تحقق من قاعدة البيانات
```

---

## هياكل البيانات (Database Schema)

### جداول أساسية

```sql
-- Users
CREATE TABLE users (
  id UUID PRIMARY KEY,
  email VARCHAR UNIQUE,
  password_hash VARCHAR,
  role ENUM ('client', 'owner', 'admin'),
  created_at TIMESTAMP
);

-- Establishments
CREATE TABLE establishments (
  id UUID PRIMARY KEY,
  owner_id UUID REFERENCES users(id),
  name VARCHAR,
  city VARCHAR,
  location VARCHAR,
  description TEXT,
  price_per_night DECIMAL,
  created_at TIMESTAMP
);

-- Reservations
CREATE TABLE reservations (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  establishment_id UUID REFERENCES establishments(id),
  check_in DATE,
  check_out DATE,
  status ENUM ('pending', 'confirmed', 'cancelled'),
  created_at TIMESTAMP
);

-- Reviews
CREATE TABLE reviews (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  establishment_id UUID REFERENCES establishments(id),
  rating INTEGER,
  comment TEXT,
  created_at TIMESTAMP
);
```

---

## متغيرات البيئة

### للـ Development

```bash
# Backend
NODE_ENV=development
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=password
DB_NAME=diyafa
JWT_SECRET=dev-secret
PORT=5000
CORS_ORIGIN=http://localhost:3000

# Frontend
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_BACKEND_URL=http://localhost:5000
NEXT_PUBLIC_ENV=development
```

### للـ Production (Vercel)

```bash
# يتم تعيينها في Vercel Dashboard
NEXT_PUBLIC_API_URL=https://diyafa-api.vercel.app/api
NEXT_PUBLIC_BACKEND_URL=https://diyafa-api.vercel.app
```

---

## استكشاف الأخطاء الشائعة

### خطأ: Cannot read properties of undefined (reading 'length')

**السبب:** API لم تُرجع البيانات
**الحل:**
```typescript
// ✅ صحيح
const items = result.data?.establishments || [];

// ❌ خطأ
const items = result.data.establishments;
```

### خطأ: CORS Error

**السبب:** Backend لم يسمح بطلبات من Frontend
**الحل:**
```javascript
// في Backend (server.js)
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
```

### خطأ: 401 Unauthorized

**السبب:** Token غير صحيح أو منتهي الصلاحية
**الحل:**
```typescript
// في lib/api.ts
const token = localStorage.getItem('authToken');
if (token) {
  headers.Authorization = `Bearer ${token}`;
}
```

---

## قائمة التحقق للتكامل الكامل

- [ ] Backend يشتغل على Port 5000
- [ ] Frontend يشتغل على Port 3000
- [ ] Database متصلة بـ Backend
- [ ] API Client يتصل بـ Backend
- [ ] التسجيل يعمل
- [ ] تسجيل الدخول يعمل
- [ ] البحث يعمل
- [ ] الحجوزات تُحفظ في DB
- [ ] الصور تُحمّل بشكل صحيح
- [ ] RTL/LTR يعمل بشكل صحيح

---

## نصائح للإنتاج

### 1. استخدم متغيرات البيئة الآمنة
```bash
# لا تكتب كلمات المرور مباشرة في الكود
echo "DB_PASSWORD=$(openssl rand -base64 32)" >> .env
```

### 2. استخدم HTTPS دائماً
```bash
# في Vercel يتم تلقائياً
# في Docker استخدم nginx كـ Reverse Proxy
```

### 3. قم بـ Backup منتظم
```bash
# قاعدة البيانات
pg_dump diyafa_db > backup.sql

# الملفات المرفوعة
tar czf uploads.tar.gz uploads/
```

### 4. راقب الأداء
```bash
# في Frontend
npm run build --analyze

# في Backend
npm run start --inspect
```

---

## الروابط الإضافية

- 📖 [Next.js API Routes](https://nextjs.org/docs/api-routes)
- 🔌 [Express.js CORS](https://expressjs.com/en/resources/middleware/cors.html)
- 🗄️ [PostgreSQL Docs](https://www.postgresql.org/docs/)
- 🐳 [Docker Compose Reference](https://docs.docker.com/compose/compose-file/)

---

## الدعم والتواصل

في حالة وجود مشاكل:

1. تحقق من Logs:
   ```bash
   docker logs diyafa-backend
   docker logs diyafa-frontend
   ```

2. اختبر الاتصال:
   ```bash
   curl http://localhost:5000/api/health
   ```

3. افتح Issue على GitHub

---

**تم إنشاؤه بـ ❤️**

*آخر تحديث: 21 يوليو 2026*
