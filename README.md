# Material Able Dashboard

لوحة تحكم React كاملة مبنية على تصميم Material Able، تتضمن:

- 🔐 تسجيل دخول وإنشاء حساب (Login / Register)
- 📊 Dashboard بإحصائيات وKPIs
- 📈 صفحة Charts تفاعلية (Recharts)
- 👥 جدول أعضاء (Members Table) مع بحث، حذف، وتصدير CSV
- ➕ صفحة إضافة عضو جديد
- 👤 صفحة Profile
- ⚙️ صفحة Settings (Appearance, Notifications, Privacy, Account)
- 🌙 Dark Mode
- 🔔 لوحة إشعارات

البيانات التي تدخلها في صفحة **Register** تظهر تلقائياً في:
- قائمة "Member's Performance" بالـ Dashboard
- جدول Members
- صفحة Profile الخاصة بك

## التشغيل محلياً

يتطلب Node.js (الإصدار 18 أو أحدث). بعد تحميل المشروع وفك الضغط:

```bash
npm install
npm start
```

سيفتح المشروع تلقائياً على `http://localhost:3000`.

### بيانات تجريبية لتسجيل الدخول
- البريد الإلكتروني: `admin@test.com`
- كلمة المرور: `123456`

أو يمكنك إنشاء حساب جديد من صفحة "إنشاء حساب".

## البناء للإنتاج

```bash
npm run build
```

ثم يمكنك معاينة المجلد الناتج `build/` بأي خادم استاتيكي، مثلاً:

```bash
npx serve -s build
```

## هيكل المشروع

```
public/
└── index.html        # صفحة HTML الرئيسية
src/
├── components/        # Layout & shared components
├── context/           # Auth & Members state (React Context)
├── pages/             # Login, Register, Dashboard, Charts, etc.
├── styles/            # Global CSS & design tokens
├── App.jsx            # Routes & route guards
└── index.js           # Entry point
```

## التخزين

البيانات (المستخدمين والأعضاء) تُحفظ في `localStorage` بالمتصفح، فهي تبقى محفوظة بعد إعادة تحميل الصفحة. لربطها بـ backend حقيقي، استبدل المنطق داخل `src/context/AuthContext.jsx` و `src/context/MembersContext.jsx` بنداءات API.
