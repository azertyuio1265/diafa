# 📖 توثيق Diyafa - منصة حجز الفنادق والمرقد

## 📑 جدول المحتويات

1. [نظرة عامة](#نظرة-عامة)
2. [البنية المعمارية](#البنية-المعمارية)
3. [الواجهة الأمامية](#الواجهة-الأمامية)
4. [الخادم الخلفي](#الخادم-الخلفي)
5. [التدفقات الرئيسية](#التدفقات-الرئيسية)
6. [الأدوار والصلاحيات](#الأدوار-والصلاحيات)

---

## 🎯 نظرة عامة

**Diyafa** هي منصة حجز فنادق ومرقد حديثة مبنية بأحدث التقنيات:

### التكنولوجيات المستخدمة

**Frontend (الواجهة الأمامية)**
- ✨ Next.js 16 - إطار عمل React متقدم
- 🎨 React 19 - مكتبة واجهات المستخدم
- 🎯 Tailwind CSS - نظام التنسيق المتقدم
- 🌐 دعم كامل للغة العربية (RTL)
- 📱 تصميم responsive (متجاوب)

**Backend (الخادم)**
- ⚡ Node.js + Express - خادم API قوي
- 🗄️ PostgreSQL - قاعدة بيانات موثوقة
- 📦 Sequelize - ORM لإدارة البيانات
- 🔐 JWT - توثيق آمن
- 🔒 bcrypt - تشفير كلمات المرور

---

## 🏗️ البنية المعمارية

```
┌─────────────────┐         ┌──────────────────┐
│   المستخدم      │         │   الواجهة الأمامية │
│   (Browser)     │◄───────►│   (Frontend)     │
└─────────────────┘         │   Next.js 16     │
                            └──────────────────┘
                                     │
                                     │ HTTP/REST
                                     │
                            ┌────────▼─────────┐
                            │   الخادم الخلفي   │
                            │   (Backend)      │
                            │   Express + Node │
                            └────────┬─────────┘
                                     │
                                     │ SQL
                                     │
                            ┌────────▼─────────┐
                            │  قاعدة البيانات  │
                            │  PostgreSQL      │
                            └──────────────────┘
```

---

## 💻 الواجهة الأمامية

### هيكل المشروع

```
frontend/
├── app/
│   ├── layout.tsx              # التخطيط الرئيسي
│   ├── page.tsx                # الصفحة الرئيسية
│   ├── providers.tsx           # مزودي السياق
│   ├── globals.css             # الأنماط العامة
│   ├── login/page.tsx          # تسجيل الدخول
│   ├── register/page.tsx       # التسجيل الجديد
│   ├── reservations/page.tsx   # حجوزات العميل
│   ├── establishment/[id]/     # تفاصيل المؤسسة
│   │   └── page.tsx
│   ├── owner/
│   │   └── dashboard/page.tsx  # لوحة تحكم المالك
│   └── admin/
│       └── dashboard/page.tsx  # لوحة تحكم الإدارة
│
└── components/
    ├── Navbar.tsx             # شريط التنقل
    ├── Hero.tsx               # قسم البطل (الرئيسي)
    ├── SearchBar.tsx          # شريط البحث
    └── EstablishmentsList.tsx # قائمة المؤسسات
```

### المكونات الرئيسية

#### 1. **Navbar** - شريط التنقل
```typescript
الميزات:
- شعار Diyafa
- روابط التنقل
- أيقونات تسجيل الدخول/التسجيل
- قوائم حسب الدور (عميل/مالك/إدارة)
```

#### 2. **Hero** - القسم الرئيسي
```typescript
الميزات:
- خلفية متدرجة جميلة
- نص ترحيبي
- أزرار البدء والتسجيل للمالكين
```

#### 3. **SearchBar** - شريط البحث
```typescript
الميزات:
- البحث حسب المدينة
- تصفية حسب النوع (فندق/مرقد)
- اختيار تاريخ الوصول والمغادرة
```

#### 4. **EstablishmentsList** - قائمة المؤسسات
```typescript
الميزات:
- عرض الفنادق والمرقد
- التقييمات والتعليقات
- الأسعار
- زر الحجز المباشر
```

### المسارات والصفحات

| المسار | الدور | الوصف |
|--------|------|--------|
| `/` | الكل | الصفحة الرئيسية |
| `/login` | الكل | تسجيل الدخول |
| `/register` | الكل | إنشاء حساب |
| `/establishment/:id` | الكل | تفاصيل المؤسسة |
| `/reservations` | عميل | حجوزاتي |
| `/owner/dashboard` | مالك | لوحة التحكم |
| `/admin/dashboard` | إدارة | إدارة النظام |

---

## 🔧 الخادم الخلفي

### هيكل المشروع

```
Backend_diyafa-main/
├── src/
│   ├── config/
│   │   └── db.js              # إعدادات قاعدة البيانات
│   ├── models/                # نماذج البيانات
│   │   ├── User.js
│   │   ├── Establishment.js
│   │   ├── Room.js
│   │   ├── Reservation.js
│   │   ├── Notification.js
│   │   └── Review.js
│   ├── controllers/           # منطق الأعمال
│   │   ├── authController.js
│   │   ├── establishmentController.js
│   │   ├── reservationController.js
│   │   └── adminController.js
│   ├── routes/               # تعريفات API
│   │   ├── authRoutes.js
│   │   ├── establishmentRoutes.js
│   │   ├── ownerRoutes.js
│   │   └── adminRoutes.js
│   ├── middleware/           # وسيطات معالجة
│   │   ├── auth.js          # توثيق JWT
│   │   └── authorize.js     # التحقق من الأدوار
│   ├── utils/               # أدوات مساعدة
│   │   ├── jwt.js
│   │   └── seed.js
│   ├── app.js              # إعدادات التطبيق
│   └── server.js           # نقطة البداية
├── package.json
└── README.md
```

### نماذج البيانات

#### User (المستخدم)
```
- id: UUID
- name: String
- email: String (فريد)
- password: String (مشفر)
- role: String (client/owner/admin)
- status: String (active/blocked)
```

#### Establishment (المؤسسة)
```
- id: UUID
- name: String
- type: String (hotel/mreqed)
- city: String
- address: String
- description: Text
- ownerId: UUID (رجوع للمالك)
- status: String (pending/validated/rejected)
- rating: Float
```

#### Room (الغرفة)
```
- id: UUID
- name: String
- type: String (single/double/suite)
- capacity: Integer
- price: Float
- available: Boolean
- establishmentId: UUID
```

#### Reservation (الحجز)
```
- id: UUID
- clientId: UUID
- roomId: UUID
- checkIn: Date
- checkOut: Date
- status: String (pending/accepted/rejected/cancelled)
- totalPrice: Float
```

### API الرئيسية

#### 🔐 Authentication (المصادقة)

```
POST /api/auth/register
البيانات:
{
  "name": "أحمد محمد",
  "email": "ahmed@example.com",
  "password": "password123",
  "role": "client" // أو "owner"
}

POST /api/auth/login
البيانات:
{
  "email": "ahmed@example.com",
  "password": "password123"
}

GET /api/auth/me
الرؤوس: Authorization: Bearer <token>
```

#### 🏨 Establishments (المؤسسات)

```
GET /api/establishments
المعاملات:
- city: String
- type: String
- status: String

GET /api/establishments/:id

POST /api/owner/establishments (متطلب: token)
البيانات:
{
  "name": "فندق القصر",
  "type": "hotel",
  "city": "الجزائر",
  "address": "شارع ديدوش مراد",
  "description": "..."
}
```

#### 🔑 Rooms (الغرف)

```
GET /api/establishments/:id/rooms

POST /api/owner/establishments/:id/rooms
البيانات:
{
  "name": "غرفة مزدوجة",
  "type": "double",
  "capacity": 2,
  "price": 80
}
```

#### 📋 Reservations (الحجوزات)

```
POST /api/reservations
البيانات:
{
  "roomId": "...",
  "checkIn": "2026-08-01",
  "checkOut": "2026-08-05"
}

GET /api/reservations/me (متطلب: token)

PATCH /api/owner/reservations/:id/accept (متطلب: token)

PATCH /api/owner/reservations/:id/reject
```

#### 👨‍💼 Admin (الإدارة)

```
GET /api/admin/establishments/pending

PATCH /api/admin/establishments/:id/validate
البيانات:
{
  "decision": "valide" // أو "rejetée"
}

GET /api/admin/users

PATCH /api/admin/users/:id/status
البيانات:
{
  "status": "blocked" // أو "active"
}
```

---

## 🔄 التدفقات الرئيسية

### 1️⃣ تدفق التسجيل الجديد

```
1. المستخدم يدخل بيانات التسجيل
   ↓
2. التحقق من صحة البيانات (Frontend)
   ↓
3. إرسال الطلب للخادم
   ↓
4. التحقق من البريد الإلكتروني (غير مستخدم)
   ↓
5. تشفير كلمة المرور
   ↓
6. حفظ في قاعدة البيانات
   ↓
7. توليد JWT Token
   ↓
8. إرجاع Token + بيانات المستخدم
   ↓
9. حفظ في LocalStorage
   ↓
10. إعادة التوجيه للصفحة الرئيسية
```

### 2️⃣ تدفق الحجز

```
1. العميل يختار غرفة
   ↓
2. يدخل تاريخ الوصول والمغادرة
   ↓
3. يضغط على "احجز الآن"
   ↓
4. يتم إنشاء حجز بحالة "pending"
   ↓
5. يتلقى صاحب المؤسسة إشعار
   ↓
6. يقبل أو يرفض الحجز
   ↓
7. يتم تحديث حالة الحجز
   ↓
8. يتلقى العميل إشعار بالنتيجة
```

### 3️⃣ تدفق التحقق من المؤسسات (الإدارة)

```
1. المالك ينشئ مؤسسة جديدة
   ↓
2. تُحفظ المؤسسة بحالة "pending"
   ↓
3. يرى الإدارة المؤسسة الجديدة
   ↓
4. تتحقق الإدارة من البيانات
   ↓
5. توافق أو ترفض المؤسسة
   ↓
6. يتلقى المالك إشعار بالنتيجة
   ↓
7. إذا تمت الموافقة، تصبح المؤسسة متاحة للعملاء
```

---

## 👥 الأدوار والصلاحيات

### 1. **العميل (Client)**

**الميزات:**
- البحث عن الفنادق والمرقد
- عرض التفاصيل والأسعار
- إجراء حجوزات
- تتبع الحجوزات
- إدارة الملف الشخصي

**الصلاحيات:**
```
✓ قراءة المؤسسات المتحققة
✓ إنشاء حجوزات
✓ عرض حجوزاته فقط
✓ إلغاء حجوزاته
✗ إنشاء مؤسسات
✗ إدارة حجوزات الآخرين
```

### 2. **المالك (Owner)**

**الميزات:**
- إنشاء وإدارة المؤسسات
- إدارة الغرف والأسعار
- استقبال معالجة الحجوزات
- عرض الإحصائيات
- التواصل مع العملاء

**الصلاحيات:**
```
✓ إنشاء/تعديل/حذف مؤسساته
✓ إدارة غرفه
✓ عرض حجوزات مؤسساته
✓ قبول/رفض الحجوزات
✗ إدارة مؤسسات الآخرين
✗ الوصول لوحة الإدارة
```

### 3. **الإدارة (Admin)**

**الميزات:**
- إدارة المستخدمين
- التحقق من المؤسسات الجديدة
- عرض الإحصائيات الشاملة
- إدارة النظام بشكل عام
- حل المشاكل

**الصلاحيات:**
```
✓ عرض/تعديل جميع المستخدمين
✓ التحقق من المؤسسات
✓ عرض جميع الحجوزات
✓ إدارة النظام
✓ توليد التقارير
✗ إجراء حجوزات بدلاً من العملاء
```

---

## 🔐 الأمان

### توثيق JWT

كل طلب محمي يتطلب:
```
Authorization: Bearer <token>
```

### تشفير كلمات المرور

تُستخدم مكتبة `bcrypt` لتشفير آمن:
```javascript
// عند التسجيل
const hashedPassword = await bcrypt.hash(password, 10);

// عند تسجيل الدخول
const isPasswordCorrect = await bcrypt.compare(
  password,
  user.password
);
```

### التحقق من الأدوار

كل مسار محمي يتحقق من دور المستخدم:
```javascript
// مثال: فقط المالكون يمكنهم إنشاء مؤسسات
router.post('/establishments', authMiddleware, authorizeOwner, createEstablishment);
```

---

## 📊 قاعدة البيانات

### الجداول الرئيسية

1. **users** - المستخدمين
2. **establishments** - الفنادق والمرقد
3. **rooms** - الغرف
4. **reservations** - الحجوزات
5. **notifications** - الإشعارات
6. **reviews** - التقييمات

### العلاقات

```
User (1) ──► (Many) Establishment (المالك)
User (1) ──► (Many) Reservation (العميل)
Establishment (1) ──► (Many) Room
Establishment (1) ──► (Many) Reservation
Room (1) ──► (Many) Reservation
User (1) ──► (Many) Notification
```

---

## 🚀 نصائح التطوير

### إضافة مميزة جديدة

1. **Backend أولاً**
   - أضف النموذج (Model)
   - أضف الـ Controller
   - أضف الـ Routes

2. **ثم Frontend**
   - أضف المكون (Component)
   - أضف الصفحة
   - اربط مع API

### اختبار الـ API

استخدم Postman أو curl:
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password"}'
```

---

## 📞 الدعم والتواصل

للأسئلة والمساعدة:
- فتح Issue على GitHub
- مراجعة المستندات الموجودة
- التحقق من سجلات الأخطاء (Logs)

---

**آخر تحديث:** يوليو 2026  
**الإصدار:** 1.0.0
