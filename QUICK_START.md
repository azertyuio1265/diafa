# 🚀 البدء السريع - Diyafa

دليل سريع لتشغيل منصة Diyafa محليًا.

## المتطلبات

- Node.js (v18+)
- PostgreSQL (v12+)
- npm أو yarn

## الخطوات

### 1️⃣ استنساخ المستودع (إذا لم تفعل ذلك)

```bash
git clone https://github.com/azertyuio1265/diafa.git
cd diafa
```

### 2️⃣ تثبيت قاعدة البيانات

```bash
# إنشاء قاعدة البيانات
createdb diyafa
```

### 3️⃣ تشغيل الخادم (Terminal 1)

```bash
cd Backend_diyafa-main
npm install
cp .env.example .env

# تحديث .env إذا لزم الأمر
# DB_HOST=localhost
# DB_PORT=5432
# DB_NAME=diyafa
# DB_USER=postgres
# DB_PASSWORD=your_password

# بدء الخادم
npm run dev
```

✅ الخادم جاهز على: `http://localhost:5000`

### 4️⃣ تشغيل الواجهة الأمامية (Terminal 2)

```bash
cd frontend
npm install
npm run dev
```

✅ الواجهة الأمامية جاهزة على: `http://localhost:3000`

## 🧪 اختبار المنصة

### تسجيل حساب جديد

1. اذهب إلى `http://localhost:3000`
2. اضغط على "إنشاء حساب"
3. اختر:
   - **عميل** للحجز
   - **مالك** لإدارة الفنادق

### حساب الإدارة الافتراضي

بعد `npm run db:seed` في الخادم:

```
البريد: admin@diyafa.dz
كلمة المرور: Admin@2026
الدور: admin
```

## 📱 الصفحات الأساسية

| الصفحة | الرابط | الوصف |
|--------|--------|--------|
| الرئيسية | `/` | البحث والاستكشاف |
| تسجيل دخول | `/login` | دخول المستخدم |
| التسجيل | `/register` | إنشاء حساب جديد |
| حجوزاتي | `/reservations` | إدارة الحجوزات |
| لوحة المالك | `/owner/dashboard` | إدارة الفندق |
| لوحة الإدارة | `/admin/dashboard` | إدارة النظام |

## 🐛 استكشاف الأخطاء

### الخادم لا يعمل

```bash
# تحقق من المنفذ
lsof -i :5000

# احذف العمليات القديمة إذا لزم الأمر
kill -9 <PID>
```

### مشكلة قاعدة البيانات

```bash
# تحقق من الاتصال
psql -U postgres -d diyafa

# أعد إنشاء قاعدة البيانات
dropdb diyafa
createdb diyafa
```

### الواجهة الأمامية لا تتصل بالخادم

- تحقق من أن الخادم يعمل على `5000`
- تحقق من ملف `.env.local` في `frontend/`
- تأكد من أن CORS مفعّل في الخادم

## 📚 المزيد من الموارد

- [Backend README](./Backend_diyafa-main/README.md)
- [Frontend README](./frontend/README.md)

---

هل تواجه مشكلة؟ ❌ فتح issue على GitHub!

حظاً موفقاً! 🎉
