# دليل النشر على Vercel 🚀

هذا الدليل يشرح كيفية نشر مشروع Diyafa على منصة Vercel بشكل متكامل.

---

## المتطلبات الأساسية

- ✅ حساب على [Vercel](https://vercel.com)
- ✅ حساب على [GitHub](https://github.com)
- ✅ مشروعك مرفوع على GitHub
- ✅ Node.js 18+ مثبت محلياً

---

## البنية المشروع على Vercel

المشروع يتكون من:

```
┌─────────────────────────────────┐
│    Vercel Frontend (Next.js)    │
│  https://diyafa.vercel.app      │
└────────────┬────────────────────┘
             │ (API Calls)
             ↓
┌─────────────────────────────────┐
│   Backend (Node.js + Express)   │
│  https://diyafa-api.vercel.app  │
│   أو استضافة خارجية (Railway)   │
└─────────────────────────────────┘
```

---

## خطوات النشر

### الخطوة 1: إعداد Backend على Vercel أو منصة أخرى

#### Option A: نشر Backend على Vercel

```bash
# 1. اذهب لـ https://vercel.com/new
# 2. اختر "Import Git Repository"
# 3. اختر مشروع diafa
# 4. في الإعدادات:

Root Directory: Backend_diyafa-main
Build Command: npm run build (أو npm install)
Output Directory: لا توجد (API فقط)

# 5. أضف متغيرات البيئة:
```

**متغيرات البيئة للـ Backend:**
```
DB_HOST=your-postgres-host
DB_PORT=5432
DB_USER=postgres_user
DB_PASSWORD=your-secure-password
DB_NAME=diyafa
JWT_SECRET=your-jwt-secret-key-here
NODE_ENV=production
```

#### Option B: نشر Backend على Railway (مُنصح به)

```bash
# 1. اذهب لـ https://railway.app
# 2. اختر "Start a New Project"
# 3. ربط GitHub repository
# 4. اختر Backend_diyafa-main
# 5. أضف PostgreSQL من Railway
# 6. أضف متغيرات البيئة أعلاه
```

ستحصل على URL مثل: `https://api.railway.app`

---

### الخطوة 2: نشر Frontend على Vercel

#### 2.1 ربط GitHub مع Vercel

```bash
# تأكد من أن المشروع مرفوع على GitHub
git push origin main
```

#### 2.2 إنشاء مشروع جديد على Vercel

1. اذهب إلى [Vercel Dashboard](https://vercel.com/dashboard)
2. اضغط على "Add New" → "Project"
3. اختر "Import Git Repository"
4. ابحث عن `diyafa` واختره
5. في إعدادات الاستيراد:

```
Project Name: diyafa
Root Directory: frontend
Framework Preset: Next.js
Build Command: npm run build
Output Directory: .next
```

#### 2.3 متغيرات البيئة (Environment Variables)

في صفحة الإعدادات على Vercel، أضف:

**للـ Production:**
```
NEXT_PUBLIC_API_URL=https://your-api-domain.com/api
NEXT_PUBLIC_BACKEND_URL=https://your-api-domain.com
```

**للـ Preview (اختياري):**
```
NEXT_PUBLIC_API_URL=https://api-dev.railway.app/api
```

---

### الخطوة 3: إعداد متقدم (اختياري)

#### تفعيل Auto-Deploy

```bash
# في Vercel Dashboard:
# Settings → Git → Deploy on push: Enable
```

#### تخصيص Domain

```bash
# في Vercel Dashboard:
# Settings → Domains
# أضف domain مخصص: diyafa.com
```

#### إعداد SSL Certificate

```bash
# يتم تلقائياً من Vercel (مجاني!)
# HTTPS سيعمل مباشرة على custom domain
```

---

## اختبار النشر محلياً

قبل النشر على Vercel، اختبر كل شيء محلياً:

### 1. تشغيل Backend محلياً

```bash
cd Backend_diyafa-main
npm install
npm run dev
# متاح على: http://localhost:5000
```

### 2. تحديث Frontend .env.local

```bash
cd frontend

# للاختبار المحلي
echo "NEXT_PUBLIC_API_URL=http://localhost:5000/api" > .env.local
echo "NEXT_PUBLIC_BACKEND_URL=http://localhost:5000" >> .env.local
```

### 3. تشغيل Frontend محلياً

```bash
npm install
npm run dev
# متاح على: http://localhost:3000
```

### 4. اختبار الوظائف

```bash
# جرب:
# ✓ الصفحة الرئيسية
# ✓ البحث عن الفنادق
# ✓ تسجيل الدخول
# ✓ إنشاء حجز
# ✓ عرض الحجوزات
```

---

## استكشاف الأخطاء

### المشكلة: "Cannot reach API"

**الحل:**
```bash
# تأكد من أن Backend يعمل
curl http://localhost:5000/api/health

# تحقق من متغيرات البيئة
echo $NEXT_PUBLIC_API_URL

# جرّب من browser dev console:
fetch('http://localhost:5000/api/establishments')
  .then(r => r.json())
  .then(d => console.log(d))
```

### المشكلة: CORS Error

**الحل:**

في Backend (server.js أو app.js):

```javascript
const cors = require('cors');

app.use(cors({
  origin: [
    'http://localhost:3000',
    'https://diyafa.vercel.app',
    'https://diyafa-api.vercel.app'
  ],
  credentials: true
}));
```

### المشكلة: Build fails on Vercel

**الحل:**
```bash
# تحقق من الأخطاء محلياً
cd frontend
npm run build

# جرّب حذف node_modules و reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

---

## معلومات مفيدة

### Vercel CLI (اختياري)

```bash
# تثبيت
npm i -g vercel

# تسجيل الدخول
vercel login

# نشر محلياً
vercel

# نشر Production
vercel --prod

# عرض Logs
vercel logs
```

### GitHub Actions (CI/CD اختياري)

أضف `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Vercel

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: vercel/action@v5
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
```

---

## قائمة تحقق قبل الإطلاق

- [ ] Backend يعمل بكفاءة
- [ ] جميع متغيرات البيئة محددة
- [ ] CORS مُعدّة بشكل صحيح
- [ ] Frontend يتصل بـ Backend بنجاح
- [ ] اختبار التسجيل والحجز
- [ ] اختبار الهواتف الذكية (responsive)
- [ ] SSL Certificate يعمل
- [ ] الأداء مقبول (< 3 ثانية)

---

## الروابط المهمة

- 📚 [Vercel Docs](https://vercel.com/docs)
- 🚀 [Next.js Deployment](https://nextjs.org/learn/basics/deploying-nextjs-app/deploy)
- 🛢️ [Railway Docs](https://railway.app/docs)
- 🔒 [CORS Guide](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS)

---

## الدعم

في حالة مواجهة مشاكل:

1. تحقق من Vercel Logs
2. تحقق من GitHub Actions Logs
3. افتح issue على GitHub
4. اتصل بـ Vercel Support

---

**ملاحظة:** بعد النشر، استمتع بـ Diyafa! 🎉

---

*آخر تحديث: 21 يوليو 2026*
