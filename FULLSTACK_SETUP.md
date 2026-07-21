/** Diyafa Full Stack - مشروع واحد متكامل على Vercel */

# 🚀 Diyafa - Full Stack Integrated

هذا مشروع **متكامل تماماً** - Frontend + Backend في **مشروع واحد فقط**!

## 📊 البنية الجديدة

```
frontend/
├── app/
│   ├── page.tsx (الصفحات)
│   ├── api/
│   │   ├── auth/
│   │   │   ├── register/route.ts
│   │   │   ├── login/route.ts
│   │   │   └── me/route.ts
│   │   ├── establishments/
│   │   │   ├── route.ts (list all)
│   │   │   └── [id]/route.ts (get single)
│   │   └── ... (API routes أخرى)
│   └── layout.tsx
│
├── lib/
│   ├── api.ts (Frontend API Client)
│   └── server/ (Backend Logic)
│       ├── db.ts (Sequelize Connection)
│       ├── jwt.ts (JWT Utils)
│       ├── auth.ts (Auth Middleware)
│       ├── models.ts (Database Models)
│       └── ...
│
├── components/ (React Components)
├── .env.local (متغيرات البيئة)
└── package.json
```

## ✨ المميزات

✅ **مشروع واحد** - بدون فصل Frontend/Backend  
✅ **نشر سهل** - ارفع على Vercel فقط!  
✅ **API محلي** - `/api/...` بدون CORS مشاكل  
✅ **Database مدمج** - PostgreSQL متصل مباشرة  
✅ **الأداء الأفضل** - Zero Latency بين Frontend و Backend  

## 🛠️ التثبيت والتشغيل

### 1. المتطلبات
```bash
- Node.js 18+
- PostgreSQL 12+
- npm or yarn
```

### 2. الخطوات

```bash
# 1. انسخ الملف
git clone https://github.com/azertyuio1265/diafa.git
cd diafa/frontend

# 2. ثبّت المتطلبات
npm install

# 3. ضع متغيرات البيئة
cp .env.example .env.local

# عدّل .env.local مع بيانات Database الخاصة بك:
# DB_HOST=localhost
# DB_USER=postgres
# DB_PASSWORD=your_password
# DB_NAME=diyafa
# JWT_SECRET=your-secret-key

# 4. شغّل المشروع
npm run dev

# الموقع متاح على:
# http://localhost:3000
```

## 🔌 كيفية عمل API

### API Routes الجديدة

جميع الـ API Routes موجودة في `frontend/app/api/`:

```
POST   /api/auth/register      - التسجيل الجديد
POST   /api/auth/login         - تسجيل الدخول
GET    /api/auth/me            - بيانات المستخدم
GET    /api/establishments     - قائمة الفنادق
GET    /api/establishments/:id - تفاصيل فندق
```

### استخدام API من Frontend

```typescript
// lib/api.ts يحتوي على API Client موحّد
import { api, endpoints } from '@/lib/api';

// التسجيل
const response = await api.post(endpoints.auth.register, {
  nom: 'أحمد',
  prenom: 'محمد',
  email: 'ahmed@example.com',
  motDePasse: 'password123',
});

// قائمة الفنادق
const establishments = await api.get(endpoints.establishments.list);

// Token يُضاف تلقائياً من localStorage
```

## 📚 الملفات المهمة

| الملف | الوصف |
|------|--------|
| `lib/server/db.ts` | اتصال Sequelize |
| `lib/server/models.ts` | Database Models |
| `lib/server/jwt.ts` | JWT Functions |
| `lib/server/auth.ts` | Auth Middleware |
| `app/api/` | All API Routes |
| `.env.local` | متغيرات البيئة |

## 🚀 النشر على Vercel

### الخطوات:

1. **اذهب لـ Vercel:**
   ```
   https://vercel.com/dashboard
   ```

2. **Import Repository:**
   - اختر `azertyuio1265/diafa`

3. **في صفحة الإعدادات:**
   - Root Directory: `frontend`
   - Build Command: `npm run build`
   - Output Directory: `.next`

4. **أضف متغيرات البيئة:**
   في `Settings → Environment Variables`:
   ```
   DB_HOST=your-database-host
   DB_PORT=5432
   DB_NAME=diyafa
   DB_USER=postgres
   DB_PASSWORD=your-password
   JWT_SECRET=your-super-secret-key
   NODE_ENV=production
   ```

5. **Deploy!**
   - اضغط `Deploy`

الموقع سيكون متاح على: `https://diyafa.vercel.app`

## 🗄️ إعداد Database

### خيار 1: محلياً (للتطوير)

```bash
# ثبّت PostgreSQL
# اعمل Database جديد
createdb diyafa

# في .env.local:
DB_HOST=localhost
DB_USER=postgres
DB_PASSWORD=your_password
```

### خيار 2: Neon (للإنتاج - موصى به)

```bash
1. اذهب: https://console.neon.tech
2. عمّل Database جديد
3. انسخ الـ Connection String
4. ضعها في Vercel Environment Variables
```

### خيار 3: AWS RDS أو حل آخر

أي قاعدة PostgreSQL ستعمل!

## 🔐 الأمان

- ✅ JWT Tokens للـ Authentication
- ✅ Password Hashing مع bcrypt
- ✅ Role-based Access Control
- ✅ Authorization Middleware

## 📝 ملاحظات مهمة

- **التوكن يُخزّن في localStorage**
- **CORS مطبقة تلقائياً** (لا توجد مشاكل)
- **Database يتم Sync تلقائياً** عند التشغيل الأول
- **الـ API Routes تعمل كـ Serverless Functions على Vercel**

## 🐛 استكشاف الأخطاء

### مشكلة: Database Connection Error

```
الحل:
1. تحقق من DB_HOST, DB_USER, DB_PASSWORD صحيحة
2. تأكد أن PostgreSQL يعمل
3. اختبر الاتصال: psql -h localhost -U postgres -d diyafa
```

### مشكلة: API 404 Error

```
الحل:
1. تحقق من الـ endpoint صحيح
2. شغّل npm run dev مرة أخرى
3. تحقق من app/api/ المجلد
```

### مشكلة: Token Expired

```
الحل:
الـ Token يُنسّاه بعد 7 أيام، اطلب Token جديد بـ login
```

## 📞 الدعم

اقرأ الملفات:
- `README.md` - ملخص عام
- `INTEGRATION_GUIDE.md` - دليل تفصيلي
- `lib/server/` - التعليقات في الملفات

---

**استمتع بـ Diyafa! 🎉**
