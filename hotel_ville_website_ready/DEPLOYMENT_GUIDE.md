# 📋 دليل النشر الكامل

## 🎯 الهدف النهائي

نشر الموقع على **Netlify** من خلال **GitHub** مع النشر التلقائي.

---

## 📊 خطوات النشر

### المرحلة 1️⃣: التحضير المحلي (على جهازك)

#### الخطوة 1: تثبيت البرامج المطلوبة

تأكد من تثبيت:
- **Node.js 18+** من https://nodejs.org/
- **pnpm** بتشغيل: `npm install -g pnpm`
- **Git** من https://git-scm.com/

#### الخطوة 2: فتح المشروع

```bash
# انسخ مجلد المشروع إلى جهازك
# افتحه في VS Code
code ./hotel_ville_website
```

#### الخطوة 3: تثبيت التبعيات

في Terminal (Ctrl + `):
```bash
pnpm install
```

#### الخطوة 4: اختبار محلي

```bash
pnpm dev
```

افتح: http://localhost:3000

اضغط `Ctrl + C` لإيقاف الخادم.

---

### المرحلة 2️⃣: إعداد GitHub

#### الخطوة 1: إنشاء حساب GitHub

إذا لم تكن لديك حساب:
1. اذهب إلى https://github.com/
2. اضغط **Sign up**
3. أكمل التسجيل

#### الخطوة 2: إنشاء مستودع جديد

1. في GitHub، اضغط **+** → **New repository**
2. أدخل اسم المستودع: `hotel_ville_website`
3. اختر **Public** (لتتمكن Netlify من الوصول إليه)
4. **لا تختر** "Initialize with README"
5. اضغط **Create repository**

#### الخطوة 3: ربط المستودع المحلي

في Terminal في VS Code:

```bash
# تكوين Git (المرة الأولى فقط)
git config --global user.name "اسمك"
git config --global user.email "بريدك@example.com"

# إضافة جميع الملفات
git add .

# إنشاء أول commit
git commit -m "Initial commit: Hotel de Ville website"

# إضافة الـ remote (استبدل USERNAME باسم حسابك)
git remote add origin https://github.com/USERNAME/hotel_ville_website.git

# رفع الكود
git branch -M main
git push -u origin main
```

✅ الآن الكود على GitHub!

---

### المرحلة 3️⃣: إعداد Netlify

#### الخطوة 1: إنشاء حساب Netlify

1. اذهب إلى https://app.netlify.com/
2. اضغط **Sign up**
3. اختر **GitHub** للتسجيل السريع
4. وافق على الأذونات

#### الخطوة 2: ربط GitHub بـ Netlify

1. في Netlify، اضغط **Add new site**
2. اختر **Import an existing project**
3. اختر **GitHub**
4. وافق على الأذونات
5. ابحث عن مستودعك `hotel_ville_website`
6. اختره

#### الخطوة 3: إعدادات البناء

Netlify سيكتشف تلقائياً:
- **Build command:** `pnpm build`
- **Publish directory:** `dist`

إذا لم يكتشفها، أدخلها يدوياً ثم اضغط **Deploy site**.

✅ الموقع الآن مباشر!

---

## 🔄 تحديث الموقع

### الطريقة 1: التحديث التلقائي (الأفضل)

```bash
# 1. قم بالتعديلات على الكود
# 2. احفظ الملفات

# 3. في Terminal:
git add .
git commit -m "وصف التغييرات"
git push origin main

# 4. Netlify سينشر تلقائياً! ✅
```

### الطريقة 2: البناء والرفع اليدوي

```bash
# 1. بناء المشروع
pnpm build

# 2. اذهب إلى Netlify
# 3. اختر موقعك
# 4. اسحب مجلد `dist` إلى منطقة الرفع
```

---

## 🚨 استكشاف الأخطاء

### المشكلة: خطأ في البناء على Netlify

**الحل:**
1. في Netlify، اذهب إلى **Deploys** → آخر نشر
2. انقر على **Deploy log**
3. ابحث عن الخطأ
4. عادة يكون بسبب:
   - نسيان تثبيت التبعيات محلياً
   - نسخ خاطئ للملفات

**الحل السريع:**
```bash
rm -rf node_modules
pnpm install
pnpm build
git add .
git commit -m "Fix build"
git push
```

### المشكلة: الموقع يظهر 404

**الحل:**
تأكد من أن `netlify.toml` موجود في جذر المشروع ويحتوي على:
```toml
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### المشكلة: الصور لا تظهر

**الحل:**
تأكد من أن الصور موجودة في:
```
client/public/
```

---

## 📊 مراقبة الموقع

### عرض حالة النشر

1. في Netlify، اختر موقعك
2. اذهب إلى **Deploys**
3. ستجد:
   - ✅ **Published:** نشر ناجح
   - 🔄 **Building:** جاري البناء
   - ❌ **Failed:** فشل البناء

### عرض السجلات

1. اضغط على أي نشر
2. اختر **Deploy log**
3. ستجد تفاصيل كاملة

---

## 🔐 الأمان والخصوصية

### متغيرات البيئة (إذا لزم الأمر)

إذا كان لديك مفاتيح سرية:

1. في Netlify، اذهب إلى **Site settings** → **Build & deploy** → **Environment**
2. أضف المتغيرات
3. لا تضعها في الكود!

---

## 📈 تحسينات الأداء

### تفعيل HTTPS

Netlify يفعلها تلقائياً ✅

### تحسين الصور

الصور الحالية محسّنة بالفعل ✅

### تسريع التحميل

- استخدم CDN (Netlify يوفره) ✅
- ضغط الملفات (Vite يفعله) ✅

---

## 🎯 قائمة التحقق النهائية

قبل النشر، تأكد من:

- ✅ جميع الملفات محفوظة
- ✅ لا توجد أخطاء في Terminal
- ✅ الموقع يعمل محلياً (`pnpm dev`)
- ✅ جميع الصور موجودة
- ✅ الروابط تعمل بشكل صحيح
- ✅ الكود مرفوع على GitHub
- ✅ Netlify متصل بـ GitHub

---

## 📞 المساعدة السريعة

| المشكلة | الحل |
|--------|------|
| الخادم لا يبدأ | `pnpm install` ثم `pnpm dev` |
| خطأ في البناء | `rm -rf node_modules && pnpm install` |
| الملفات لم تُرفع | `git status` ثم `git push` |
| الموقع بطيء | امسح cache في Netlify |
| الصور لا تظهر | تحقق من المسار في `client/public/` |

---

## 🎉 تم!

الآن موقعك:
- ✅ على GitHub
- ✅ على Netlify
- ✅ ينشر تلقائياً عند كل تحديث

**استمتع بموقعك! 🚀**
