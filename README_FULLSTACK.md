# 🚀 Diyafa - Full Stack Integrated Platform

منصة حجز الفنادق والمرقد المتكاملة - **مشروع واحد فقط!**

## ⚡ الجديد في هذا الإصدار

✅ **مشروع متكامل تماماً** - Frontend + Backend معاً  
✅ **نشر على Vercel فقط** - بدون معقدات!  
✅ **API محلي** - `/api/...` بدون مشاكل CORS  
✅ **Database مدمج** - PostgreSQL متصل مباشرة  
✅ **السرعة الفائقة** - Zero latency بين الطبقات  

## 🏗️ البنية الجديدة

```
frontend/                    ← المشروع الوحيد الذي تحتاجه!
├── app/
│   ├── page.tsx            ← الصفحات
│   ├── api/                ← API Routes (Backend)
│   │   ├── auth/
│   │   ├── establishments/
│   │   ├── reservations/
│   │   └── ...
│   └── layout.tsx
├── lib/
│   ├── api.ts              ← Frontend API Client
│   └── server/             ← Backend Logic
│       ├── db.ts           ← Database
│       ├── models.ts       ← Models
│       ├── jwt.ts          ← Auth
│       └── ...
├── components/             ← React Components
└── .env.local              ← متغيرات البيئة
```

## 🎯 المميزات

### للعملاء
- 🔍 البحث عن الفنادق والمرقد
- 📅 حجز الغرف والأماكن
- 💬 تقييم وتقديم آراء
- 📱 تطبيق متجاوب (Responsive)

### للمالكين
- 🏨 إدارة الفنادق والمرقد
- 🛏️ إدارة الغرف والأسعار
- 📊 عرض الحجوزات والإحصائيات
- ✅ قبول/رفض الحجوزات

### للمسؤولين
- 👥 إدارة المستخدمين
- ✔️ التحقق من المؤسسات
- 📈 إحصائيات النظام
- 🔐 التحكم في الأمان

## 🚀 البدء السريع

### الخطوة 1: استنساخ المشروع

```bash
git clone https://github.com/azertyuio1265/diafa.git
cd diafa/frontend
```

### الخطوة 2: تثبيت المتطلبات

```bash
npm install
```

### الخطوة 3: إعداد متغيرات البيئة

```bash
cp .env.example .env.local
```

**عدّل `.env.local`** مع بيانات قاعدة بيانات PostgreSQL:

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=diyafa
DB_USER=postgres
DB_PASSWORD=your_password_here
JWT_SECRET=your-super-secret-key
NODE_ENV=development
```

### الخطوة 4: تشغيل المشروع

```bash
npm run dev
```

**الموقع متاح على:** `http://localhost:3000`

## 📊 API Routes

جميع الـ API Routes متاحة في `app/api/`:

### Authentication
```
POST   /api/auth/register
POST   /api/auth/login
GET    /api/auth/me
```

### Establishments
```
GET    /api/establishments              (list all)
GET    /api/establishments/[id]         (get single)
POST   /api/establishments              (create - owner only)
PUT    /api/establishments/[id]         (update - owner only)
```

### Reservations
```
GET    /api/reservations                (my reservations)
POST   /api/reservations                (create)
PUT    /api/reservations/[id]           (update)
DELETE /api/reservations/[id]           (cancel)
```

### Health
```
GET    /api/health                      (check status)
```

## 🗄️ قاعدة البيانات

### الجداول الرئيسية

| الجدول | الوصف |
|--------|--------|
| `users` | المستخدمين (clients, owners, admins) |
| `establishments` | الفنادق والمرقد |
| `rooms` | الغرف والأماكن |
| `reservations` | الحجوزات |
| `reviews` | التقييمات والآراء |
| `notifications` | الإشعارات |

## 📦 الملفات المهمة

| الملف | الوصف |
|------|--------|
| `lib/server/db.ts` | اتصال Sequelize |
| `lib/server/models.ts` | Database Models |
| `lib/server/jwt.ts` | JWT Functions |
| `lib/server/auth.ts` | Auth Middleware |
| `lib/api.ts` | Frontend API Client |
| `app/api/` | API Routes |

## 🚢 النشر على Vercel

### الخطوات:

1. **اذهب لـ Vercel:**
   ```
   https://vercel.com/dashboard
   ```

2. **اختر "Add New" → "Project"**

3. **اختر "Import Git Repository"**
   - ابحث عن: `azertyuio1265/diafa`
   - اختره

4. **في صفحة الإعدادات:**
   ```
   Root Directory: frontend
   Build Command: npm run build
   Output Directory: .next
   ```

5. **أضف متغيرات البيئة:**
   
   اذهب إلى `Settings → Environment Variables` وأضف:
   
   ```
   DB_HOST = your-database-host (من Neon/AWS/أي host)
   DB_PORT = 5432
   DB_NAME = diyafa
   DB_USER = postgres
   DB_PASSWORD = your_password
   JWT_SECRET = your-secret-key-production
   NODE_ENV = production
   ```

6. **اضغط "Deploy"**

✅ **تم! موقعك متاح على:** `https://diyafa.vercel.app`

## 🗄️ إعداد Database للإنتاج

### خيار 1: Neon (موصى به - مجاني!)

```
1. اذهب: https://console.neon.tech
2. عمّل database جديد
3. انسخ Connection String
4. ضعها في Vercel Environment Variables
```

### خيار 2: AWS RDS

```
1. عمّل RDS PostgreSQL instance
2. احصل على Host, Port, Username, Password
3. ضعها في Environment Variables
```

### خيار 3: Railway

```
1. اذهب: https://railway.app
2. عمّل PostgreSQL database
3. احصل على credentials
4. ضعها في Environment Variables
```

## 📚 الاستخدام

### تسجيل حساب جديد

```typescript
import { api, endpoints } from '@/lib/api';

const response = await api.post(endpoints.auth.register, {
  nom: 'أحمد',
  prenom: 'محمد',
  email: 'ahmed@example.com',
  motDePasse: 'password123',
  role: 'client', // أو 'owner'
});

// الـ Token يُخزّن تلقائياً في localStorage
```

### الحصول على قائمة الفنادق

```typescript
const establishments = await api.get(endpoints.establishments.list);
```

### إنشاء حجز

```typescript
const reservation = await api.post(endpoints.reservations.create, {
  roomId: 'room-uuid',
  dateDebut: '2025-01-10',
  dateFin: '2025-01-15',
  nbPersonnes: 2,
  prixTotal: 500,
});
```

## 🔐 الأمان

- ✅ JWT Authentication (7 days expiry)
- ✅ Password Hashing مع bcrypt
- ✅ Role-based Access Control (RBAC)
- ✅ Authorization Middleware
- ✅ Input Validation

## 🐛 استكشاف الأخطاء

### مشكلة: Database Connection Failed

```
الحل:
1. تحقق من DB_HOST, DB_USER, DB_PASSWORD صحيحة
2. تأكد أن PostgreSQL يعمل
3. اختبر الاتصال: psql -h DB_HOST -U DB_USER -d diyafa
```

### مشكلة: API Returns 404

```
الحل:
1. تحقق من الـ endpoint صحيح
2. شغّل npm run dev مرة أخرى
3. تحقق من app/api/ المجلد
```

### مشكلة: Token Expired

```
الحل:
اطلب Token جديد بـ login، التوكن ينتهي بعد 7 أيام
```

## 📖 قراءة إضافية

- `FULLSTACK_SETUP.md` - شرح مفصّل للـ Full Stack Setup
- `INTEGRATION_GUIDE.md` - دليل التكامل
- `lib/server/` - التعليقات في الملفات

## 👨‍💻 المطورين

### البنية الداخلية

```
Frontend (React)
     ↓
lib/api.ts (API Client)
     ↓
app/api/* (Route Handlers)
     ↓
lib/server/ (Business Logic)
     ↓
PostgreSQL Database
```

### إضافة API جديد

1. أنشئ ملف في `app/api/your-route/route.ts`
2. استخدم Models من `lib/server/models.ts`
3. استخدم Auth Middleware عند الحاجة
4. رجّع `NextResponse.json(data, { status })`

## 📄 الترخيص

MIT

## 📞 الدعم

للمساعدة أو الإبلاغ عن مشاكل، اتصل بـ...

---

**استمتع بـ Diyafa! 🎉**

نشأ بـ ❤️ لـ الجزائر
