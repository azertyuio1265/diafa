# Supabase Quick Start - 5 دقائق فقط!

## الخطوة 1: إنشاء حساب Supabase (2 دقيقة)

1. اذهب إلى: https://supabase.com
2. اضغط "Start Your Project"
3. سجل الدخول عبر GitHub أو البريد الإلكتروني

---

## الخطوة 2: إنشاء مشروع (2 دقيقة)

1. اضغط "New Project"
2. أملأ التفاصيل:
   - **Project Name**: `diyafa`
   - **Database Password**: اختر كلمة مرور قوية
   - **Region**: اختر المنطقة الأقرب
   - **Plan**: اختر "Free"
3. اضغط "Create new project"
4. انتظر 1-2 دقيقة حتى ينتهي الإعداد

---

## الخطوة 3: حصول على المفاتيح (1 دقيقة)

1. اذهب إلى **Settings** → **API**
2. انسخ هذه المفاتيح:
   - **Project URL**: (يبدأ بـ `https://`)
   - **anon key**: (المفتاح العام)
   - **service_role key**: (المفتاح السري)

---

## الخطوة 4: إنشاء قاعدة البيانات (التلقائية!)

**لا تقلق!** قاعدة البيانات تُنشأ تلقائياً. فقط افتح SQL Editor وشغّل هذا الملف:

```
SUPABASE_SETUP.md → انسخ SQL من القسم "Step 3"
```

---

## الخطوة 5: تحديث المشروع

```bash
cd frontend
cp .env.example .env.local
```

عدّل `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_KEY=your-service-key
JWT_SECRET=any-random-string
```

---

## الخطوة 6: شغّل محلياً

```bash
npm install
npm run dev
```

موقعك: http://localhost:3000 ✅

---

## الخطوة 7: انشر على Vercel

1. اذهب: https://vercel.com/dashboard
2. "Add New" → "Project"
3. اختر `diafa`
4. Root Directory: `frontend`
5. أضف الـ Environment Variables (نفس .env.local)
6. Deploy!

موقعك النهائي: https://diyafa.vercel.app 🚀

---

## ✅ تمام!

مشروعك متكامل الآن:
- ✓ Frontend (Next.js + React)
- ✓ Backend (API Routes)
- ✓ Database (Supabase)
- ✓ Hosting (Vercel)

كل شيء على استضافة واحدة! 🎉
