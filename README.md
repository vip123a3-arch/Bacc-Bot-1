# باك بوت VIP | Bacc-Bot Web Platform

منصة تعليمية ذكية لطلاب الصف الأول الثانوي في مصر، مدعومة بذكاء Gemini الاصطناعي.

بُنيت بـ: **Next.js 14 (App Router) + TypeScript + Tailwind CSS + Prisma + NextAuth + Gemini API**

---

## 🚀 التشغيل محليًا (على جهازك)

### 1) ثبّت المتطلبات
تأكد إن عندك [Node.js](https://nodejs.org) نسخة 18 أو أحدث.

### 2) ثبّت المكتبات
```bash
npm install
```

### 3) جهّز ملف المتغيرات السرية
انسخ ملف `.env.example` وسمّيه `.env.local`، وافتحه وحط بياناتك:

```bash
cp .env.example .env.local
```

في ملف `.env.local`:
- **GEMINI_API_KEY**: مفتاحك من [Google AI Studio](https://aistudio.google.com/apikey)
- **NEXTAUTH_SECRET**: نص عشوائي طويل (نفّذ `openssl rand -base64 32` أو أي مولّد أونلاين)
- **ADMIN_ID**: مسيباه `6371860942` كما هو، أو غيّره لأي رقم تعريفي تختاره

> ⚠️ **مهم جدًا:** ملف `.env.local` ده محمي تلقائيًا بملف `.gitignore` ومستحيل يترفع مع الكود على GitHub. متحطش المفتاح في أي ملف تاني غير ده.

### 4) جهّز قاعدة البيانات
```bash
npx prisma db push
```
هيتعمل ملف `dev.db` (قاعدة بيانات SQLite) تلقائيًا وبيه كل الجداول.

### 5) شغّل المنصة
```bash
npm run dev
```
افتح المتصفح على: **http://localhost:3000**

---

## 👑 حساب الإدمن

سجّل حساب جديد من صفحة `/register`، وفي خانة "الرقم التعريفي" حط نفس القيمة الموجودة في `ADMIN_ID` بملف `.env.local` (افتراضيًا `6371860942`). هيتفعّل تلقائيًا كحساب إدمن بصلاحيات كاملة مجانية.

---

## 📤 رفع المشروع على GitHub

```bash
git init
git add .
git commit -m "Initial commit - Bacc-Bot VIP"
git branch -M main
git remote add origin <رابط الريبو بتاعك>
git push -u origin main
```

ملف `.env.local` **مش هيترفع خالص** — ده مقصود ومحمي. أي حد يفتح الريبو مش هيلاقي مفتاح Gemini بتاعك.

---

## ☁️ النشر (Deploy) مجانًا

أسهل طريقة: [Vercel](https://vercel.com) (نفس الشركة الصانعة لـ Next.js)

1. اربط حساب GitHub بتاعك مع Vercel
2. Import المشروع
3. في إعدادات المشروع على Vercel، ضيف نفس المتغيرات اللي في `.env.local` (Environment Variables)
4. لقاعدة البيانات في الإنتاج، الأفضل تستخدم قاعدة بيانات مستضافة زي [Neon](https://neon.tech) أو [Turso](https://turso.tech) بدل SQLite المحلية، وتغيّر `provider` في `prisma/schema.prisma` لـ `postgresql` وتحدّث `DATABASE_URL`

---

## 🗂️ هيكل المشروع

```
src/
  app/
    (app)/            → الصفحات بعد تسجيل الدخول (بها Sidebar مشترك)
      dashboard/       → /dashboard
      subjects/        → /subjects
      subject/[id]/    → /subject/:subjectId
      systems/         → /systems
      store/           → /store
      solver/          → /solver
      admin/           → /admin
    login/, register/  → صفحات الدخول والتسجيل
    api/               → كل الـ API routes (auth, gemini, points, store)
  components/          → Sidebar, EmergencyButton, Providers
  lib/                 → curriculum.ts, gemini.ts, points.ts, auth.ts, prisma.ts
prisma/
  schema.prisma        → هيكل قاعدة البيانات كاملة
```

## ✨ المميزات المُنفذة

- ✅ 7 صفحات كاملة بنظام Multi-Page Routing حقيقي (مش Single Page)
- ✅ دعم RTL كامل + Dark Mode
- ✅ تسجيل دخول/تسجيل حساب حقيقي (NextAuth + قاعدة بيانات)
- ✅ المنهج الكامل للصف الأول الثانوي مبني في `/subjects` و `/subject/:id`
- ✅ 5 أنظمة تعليمية × 4 أساليب لكل نظام، مربوطة بـ Gemini لتوليد المذكرات
- ✅ نظام نقاط كامل (كسب + إنفاق) بقاعدة بيانات حقيقية
- ✅ متجر بكل الأسعار والباقات المحددة
- ✅ صلاحيات إدمن (Bypass كامل لنظام النقاط)
- ✅ محلل صور بالذكاء الاصطناعي (Gemini Vision) في `/solver`
- ✅ بروتوكول "طوارئ الفهم" بزر عائم + مكافأة 20 نقطة
- ✅ زر الوضع الليلي، لوحة الإنجازات، التحدي اليومي

## 🔒 ملاحظة أمان

لو أي مفتاح Gemini سبق وظهر في محادثة أو مكان عام، **ألغيه وطلّع واحد جديد** من [Google AI Studio](https://aistudio.google.com/apikey) قبل ما تستخدمه هنا.
