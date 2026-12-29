# سكاتّو: تصميم تطبيق السائق

| النسخة | الرابط | الملفات |
|---|---|---|
| الصفحة الدعائية | https://abdoshebani04.github.io/scatto-demo/ | [`docs/`](docs/) |
| التطبيق التجريبي، كل أزراره تعمل | https://abdoshebani04.github.io/scatto-demo/app/ | [`docs/app/`](docs/app/) |
| دليل التصميم: الشاشات والهوية والحركة والحقول | https://abdoshebani04.github.io/scatto-demo/design/ | [`docs/design/`](docs/design/) |
| التقرير PDF | https://abdoshebani04.github.io/scatto-demo/scatto-driver-app.pdf | [`docs/scatto-driver-app.pdf`](docs/scatto-driver-app.pdf) |

تعمل الروابط بعد تفعيل GitHub Pages: من Settings ثم Pages، اختر الفرع `main` والمجلد `/docs`.

الأسماء والأرقام والأسعار كلها أمثلة، ولا تُرسل أي بيانات من التطبيق التجريبي.

## التعديل

المصدر في `source/src`، وما يُنشر في `docs`. بعد أي تعديل:

```bash
cd source && npm install && npm run build
```

- النصوص المشتركة بين الدليل والتقرير: `source/src/content.js`
- قاموس الحقول: `source/src/fields.js`
- الشاشات: `source/src/app`
- الشعار كما سُلّم: `source/logo`

العنوان المنشور مكتوب في `source/src/site.json`، ويتغير إذا انتقل المستودع أو تغيّر اسمه.

`npm run pdf` يعيد إنشاء التقرير، و`npm run pictures` يعيد صور الشاشات.

## الحقوق

خط Rubik برخصة OFL، وأيقونات Phosphor برخصة MIT. خرائط طرابلس من بيانات © OpenStreetMap contributors وOverture Maps. الشعار ملك أصحابه.
