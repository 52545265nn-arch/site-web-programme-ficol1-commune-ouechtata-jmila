# 🚀 تعليمات الإعداد والرفع - Hôtel de Ville Website

## 📋 المتطلبات الأساسية

قبل البدء، تأكد من تثبيت البرامج التالية على جهازك:

1. **Node.js** (الإصدار 18 أو أحدث): https://nodejs.org/
2. **pnpm** (مدير الحزم): 
   ```bash
   npm install -g pnpm
   ```
3. **Git**: https://git-scm.com/
4. **VS Code** (محرر الكود): https://code.visualstudio.com/

---

## 🛠️ الخطوة 1: تجهيز المشروع محلياً

### 1.1 فتح المشروع في VS Code

```bash
# انسخ مجلد المشروع إلى مكان آمن على جهازك
# ثم افتحه في VS Code
code ./hotel_ville_website
```

### 1.2 تثبيت التبعيات

افتح **Terminal** في VS Code (Ctrl + `) واكتب:

```bash
pnpm install
```

⏳ **ملاحظة:** قد تستغرق هذه العملية 5-10 دقائق في المرة الأولى.

---

## 🎮 الخطوة 2: تشغيل المشروع محلياً

### 2.1 تشغيل خادم التطوير

في Terminal في VS Code، اكتب:

```bash
pnpm dev
```

ستظهر رسالة مثل هذه:
```
  VITE v7.1.7  ready in 1234 ms

  ➜  Local:   http://localhost:3000/
  ➜  press h + enter to show help
```

### 2.2 الوصول إلى الموقع

افتح متصفحك واذهب إلى:
```
http://localhost:3000/
```

✅ الموقع الآن يعمل محلياً على جهازك!

### 2.3 إيقاف الخادم

اضغط `Ctrl + C` في Terminal لإيقاف الخادم.

---

## 🔨 الخطوة 3: بناء المشروع (Build) للإنتاج

عندما تكون جاهزاً للرفع على Netlify، قم بـ Build للمشروع:

```bash
pnpm build
```

✅ سيتم إنشاء مجلد `dist` يحتوي على جميع الملفات الجاهزة للرفع.

---

## 📤 الخطوة 4: رفع الكود على GitHub

### 4.1 إنشاء مستودع على GitHub

1. اذهب إلى https://github.com/new
2. أنشئ مستودع جديد باسم `hotel_ville_website`
3. **لا تختر** "Initialize with README" (سنقوم بذلك محلياً)

### 4.2 ربط المستودع المحلي بـ GitHub

في Terminal في VS Code:

```bash
# إضافة الملفات للـ Git
git add .

# إنشاء أول commit
git commit -m "Initial commit: Hotel de Ville website with responsive design"

# إضافة الـ remote (استبدل USERNAME باسم حسابك على GitHub)
git remote add origin https://github.com/USERNAME/hotel_ville_website.git

# رفع الكود إلى GitHub
git branch -M main
git push -u origin main
```

✅ الآن الكود موجود على GitHub!

---

## 🌐 الخطوة 5: رفع الموقع على Netlify

### 5.1 تحضير ملفات Netlify

قم بـ Build أولاً:

```bash
pnpm build
```

### 5.2 رفع يدوي على Netlify

1. اذهب إلى https://app.netlify.com/
2. سجل دخول أو أنشئ حساب جديد
3. اختر **"Add new site"** → **"Deploy manually"**
4. اسحب مجلد `dist` إلى منطقة الرفع أو اختره من جهازك

✅ الموقع الآن مباشر على Netlify!

### 5.3 (اختياري) ربط Netlify بـ GitHub للنشر التلقائي

1. في Netlify، اذهب إلى **Site settings** → **Build & deploy**
2. اختر **"Connect to Git"** → **GitHub**
3. اختر المستودع `hotel_ville_website`
4. اترك الإعدادات الافتراضية:
   - **Build command:** `pnpm build`
   - **Publish directory:** `dist`

✅ الآن أي تحديث تدفعه إلى GitHub سيتم نشره تلقائياً على Netlify!

---

## 📝 ملخص الأوامر الأساسية

| الأمر | الوصف |
|-------|-------|
| `pnpm install` | تثبيت التبعيات |
| `pnpm dev` | تشغيل خادم التطوير |
| `pnpm build` | بناء المشروع للإنتاج |
| `pnpm preview` | معاينة البناء محلياً |
| `git add .` | إضافة جميع الملفات للـ Git |
| `git commit -m "message"` | حفظ التغييرات |
| `git push` | رفع التغييرات إلى GitHub |

---

## 🐛 استكشاف الأخطاء

### المشكلة: الخادم لا يبدأ
**الحل:**
```bash
# تأكد من تثبيت التبعيات
pnpm install

# جرب تشغيل الخادم مرة أخرى
pnpm dev
```

### المشكلة: خطأ في البناء
**الحل:**
```bash
# امسح مجلد node_modules والـ cache
rm -rf node_modules
rm -rf dist
pnpm install
pnpm build
```

### المشكلة: الملفات لم تُرفع إلى GitHub
**الحل:**
```bash
# تحقق من حالة Git
git status

# أضف الملفات المفقودة
git add .
git commit -m "Update files"
git push
```

---

## 📂 هيكلية المشروع

```
hotel_ville_website/
├── client/                    # ملفات React الأمامية
│   ├── src/
│   │   ├── pages/            # صفحات الموقع
│   │   ├── components/       # مكونات React
│   │   ├── App.tsx           # التطبيق الرئيسي
│   │   └── main.tsx          # نقطة الدخول
│   ├── public/               # الملفات الثابتة (الصور، الشعارات)
│   └── index.html            # ملف HTML الرئيسي
├── dist/                     # مجلد البناء (يُنشأ بـ pnpm build)
├── package.json              # ملف التبعيات
├── vite.config.ts            # إعدادات Vite
├── tsconfig.json             # إعدادات TypeScript
└── README.md                 # هذا الملف

```

---

## ✨ التعديلات التي تمت

✅ تحديث بيانات **Makrem Belgeid** بالمسمى والوصف الجديد  
✅ تكبير وتحسين **الديابوراما** في الصفحة الرئيسية  
✅ تحسين **التجاوب (Responsiveness)** للهواتف والحواسيب  
✅ إصلاح **المسارات** بين جميع صفحات المشروع  

---

## 📞 الدعم والمساعدة

إذا واجهت أي مشاكل:

1. تحقق من أن جميع البرامج المطلوبة مثبتة
2. جرب حذف `node_modules` وإعادة التثبيت
3. تأكد من اتصالك بالإنترنت
4. ابحث عن الخطأ في Google أو Stack Overflow

---

**تم الإعداد بنجاح! 🎉**

استمتع بموقعك الجديد! 🚀
