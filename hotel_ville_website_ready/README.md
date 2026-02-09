# 🏛️ Hôtel de Ville Website - Commune Ouechtata-Jmila

موقع إلكتروني حديث وسريع الاستجابة لعرض مشاريع برنامج FICOL 1 للبلدية.

## ✨ المميزات

- ✅ **تصميم متجاوب (Responsive):** يعمل بشكل مثالي على الهواتف والحواسيب
- ✅ **أداء عالي:** مبني باستخدام React و Vite لأداء سريع جداً
- ✅ **واجهة حديثة:** تصميم احترافي مع Tailwind CSS
- ✅ **ديابوراما محسّنة:** عرض صور المشاريع بطريقة احترافية
- ✅ **ملاحة سلسة:** تنقل سهل بين جميع الصفحات والمشاريع

## 🚀 البدء السريع

### المتطلبات

- **Node.js** 18+ (https://nodejs.org/)
- **pnpm** (https://pnpm.io/)
- **Git** (https://git-scm.com/)

### التثبيت والتشغيل

```bash
# 1. استنساخ المستودع (أو فك الضغط عن الملف)
git clone https://github.com/USERNAME/hotel_ville_website.git
cd hotel_ville_website

# 2. تثبيت التبعيات
pnpm install

# 3. تشغيل خادم التطوير
pnpm dev

# 4. افتح المتصفح على
# http://localhost:3000
```

## 📦 الأوامر الأساسية

| الأمر | الوصف |
|-------|-------|
| `pnpm dev` | تشغيل خادم التطوير |
| `pnpm build` | بناء المشروع للإنتاج |
| `pnpm preview` | معاينة البناء محلياً |
| `pnpm format` | تنسيق الكود تلقائياً |

## 📂 هيكلية المشروع

```
hotel_ville_website/
├── client/                    # تطبيق React الأمامي
│   ├── src/
│   │   ├── pages/            # الصفحات الرئيسية
│   │   ├── components/       # مكونات React
│   │   ├── App.tsx           # التطبيق الرئيسي
│   │   └── main.tsx          # نقطة الدخول
│   ├── public/               # الملفات الثابتة
│   │   ├── assets/           # صور المشاريع
│   │   └── *.jpg, *.png      # الشعارات والصور
│   └── index.html            # ملف HTML الرئيسي
├── dist/                     # مجلد البناء (يُنشأ بـ pnpm build)
├── package.json              # التبعيات والأوامر
├── vite.config.ts            # إعدادات Vite
├── tailwind.config.js        # إعدادات Tailwind CSS
└── tsconfig.json             # إعدادات TypeScript
```

## 🌐 النشر على Netlify

### الطريقة 1: النشر اليدوي

```bash
# 1. بناء المشروع
pnpm build

# 2. اذهب إلى https://app.netlify.com/
# 3. اختر "Deploy manually"
# 4. اسحب مجلد `dist` إلى منطقة الرفع
```

### الطريقة 2: النشر التلقائي من GitHub

1. ادفع الكود إلى GitHub
2. في Netlify، اختر "Connect to Git"
3. اختر المستودع `hotel_ville_website`
4. اترك الإعدادات الافتراضية:
   - **Build command:** `pnpm build`
   - **Publish directory:** `dist`

## 🔄 رفع التحديثات على GitHub

```bash
# 1. أضف التغييرات
git add .

# 2. أنشئ commit
git commit -m "وصف التغييرات"

# 3. ادفع إلى GitHub
git push origin main
```

## 📝 التعديلات الأخيرة

✅ **تحديث بيانات Makrem Belgeid:**
- المسمى الوظيفي: `point focal assistance technique et administrative`
- الوصف: `architecte-expert national GOPA tech TUNISIA BRANCH`

✅ **تحسينات الديابوراما:**
- تكبير صور المشاريع لعرض أفضل
- تحسين التنسيق والتخطيط

✅ **تحسينات التجاوب:**
- تصميم متوافق تماماً مع الهواتف الذكية
- تحسين الهيدر والقوائم للأجهزة الصغيرة

✅ **إصلاح المسارات:**
- ضمان التنقل السلس بين جميع الصفحات والمشاريع

## 🛠️ استكشاف الأخطاء

### المشكلة: الخادم لا يبدأ

```bash
# احذف node_modules وأعد التثبيت
rm -rf node_modules pnpm-lock.yaml
pnpm install
pnpm dev
```

### المشكلة: خطأ في البناء

```bash
# امسح مجلد dist وأعد البناء
rm -rf dist
pnpm build
```

### المشكلة: الصور لا تظهر

تأكد من أن الصور موجودة في:
```
client/public/
```

## 📞 المساعدة والدعم

للمزيد من المعلومات، راجع ملف `SETUP_INSTRUCTIONS.md` في المشروع.

## 📄 الترخيص

هذا المشروع مرخص تحت رخصة MIT.

---

**تم التطوير بواسطة:** Manus  
**آخر تحديث:** فبراير 2026  
**الإصدار:** 1.0.0
