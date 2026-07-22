# Diyafa - منصة حجز الفنادق والمرقد

منصة حديثة وسهلة الاستخدام لحجز الفنادق والمرقد في الجزائر.

## 🏗️ البنية

المشروع يتكون من جزأين:

### 1. Backend (الخادم)
- **الموقع:** `Backend_diyafa-main/`
- **التكنولوجيا:** Node.js + Express + PostgreSQL (Sequelize)
- **المنفذ:** `5000`

### 2. Frontend (الواجهة الأمامية)
- **الموقع:** `frontend/`
- **التكنولوجيا:** Next.js 16 + React 19 + Tailwind CSS
- **المنفذ:** `3000`

## 🚀 البدء السريع

### تثبيت الخادم (Backend)

```bash
cd Backend_diyafa-main
npm install
cp .env.example .env
# عدّل .env بأوامر قاعدة البيانات الخاصة بك

# إنشاء قاعدة البيانات
createdb diyafa

# بدء الخادم
npm run dev
```

الخادم سيكون متاح على: `http://localhost:5000`

### تثبيت الواجهة الأمامية (Frontend)

```bash
cd frontend
npm install
npm run dev
```

الواجهة الأمامية ستكون متاح على: `http://localhost:3000`

## 📋 الميزات الرئيسية

### للعملاء (Clients)
- ✅ البحث عن الفنادق والمرقد
- ✅ عرض التفاصيل والأسعار
- ✅ إجراء حجوزات
- ✅ تتبع الحجوزات
- ✅ إدارة الملف الشخصي

### للمالكين (Owners)
- ✅ إنشاء وإدارة المؤسسات
- ✅ إدارة الغرف والأسعار
- ✅ استقبال ومعالجة الحجوزات
- ✅ عرض الإحصائيات والإيرادات
- ✅ لوحة تحكم شاملة

### للمسؤولين (Admins)
- ✅ إدارة المستخدمين
- ✅ التحقق من المؤسسات الجديدة
- ✅ عرض التقارير والإحصائيات
- ✅ إدارة النظام بشكل عام

## 📄 الصفحات المتاحة

### الصفحات العامة
- `/` - الصفحة الرئيسية مع البحث
- `/login` - صفحة تسجيل الدخول
- `/register` - صفحة التسجيل

### صفحات العملاء
- `/search` - البحث المتقدم
- `/establishment/[id]` - تفاصيل المؤسسة
- `/reservations` - حجوزاتي

### صفحات المالكين
- `/owner/dashboard` - لوحة التحكم
- `/owner/establishments` - إدارة الفنادق
- `/owner/rooms` - إدارة الغرف
- `/owner/reservations` - الحجوزات الواردة

### صفحات المسؤولين
- `/admin/dashboard` - لوحة إدارة النظام
- `/admin/establishments` - إدارة المؤسسات
- `/admin/users` - إدارة المستخدمين
- `/admin/reservations` - عرض الحجوزات

## 🎨 التصميم

الواجهة الأمامية تم بناؤها بـ:
- **Tailwind CSS** للتنسيق
- **React 19** للمكونات التفاعلية
- **Next.js 16** للتوجيه وSSR
- **اللغة العربية (RTL)** للدعم الكامل

## 🔌 API الرئيسية

المزيد من التفاصيل عن API متاح في ملف `Backend_diyafa-main/README.md`

## 📦 المكونات الأساسية

```
frontend/
├── app/
│   ├── layout.tsx           # تخطيط رئيسي
│   ├── page.tsx             # الصفحة الرئيسية
│   ├── login/               # تسجيل الدخول
│   ├── register/            # التسجيل
│   ├── establishment/[id]/  # تفاصيل المؤسسة
│   ├── reservations/        # حجوزات العميل
│   ├── owner/               # صفحات المالك
│   └── admin/               # صفحات الإدارة
├── components/
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── SearchBar.tsx
│   └── EstablishmentsList.tsx
└── app/globals.css          # الأنماط العامة
```

## 🔐 المتطلبات الأمنية

- التحقق من JWT token في كل طلب محمي
- كلمات مرور مشفرة بـ bcrypt
- معالجة صحيحة للأخطاء
- CORS محفوظة من الخادم

## 📝 متغيرات البيئة

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### Backend (.env)
```
DB_HOST=localhost
DB_PORT=5432
DB_NAME=diyafa
DB_USER=postgres
DB_PASSWORD=your_password
JWT_SECRET=your_secret_key
```

## 🚦 المراحل التالية

- [ ] إضافة الدفع الإلكتروني (CIB/Edahabia)
- [ ] رفع الصور للمؤسسات
- [ ] WebSocket للإشعارات الفورية
- [ ] إرسال البريد الإلكتروني
- [ ] نظام التقييمات والتعليقات

## 📞 الدعم

للمساعدة والدعم، يرجى فتح issue في مستودع المشروع.

---

تم إنشاؤه بـ ❤️ بواسطة Diyafa Team - 2026
