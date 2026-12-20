# محمود كرم — بورتوفوليو التصوير

موقع بورتوفوليو عربي باتجاه RTL مبني بـ React وTypeScript وVite وTailwind CSS، مع معرض أعمال للصور المقدمة ضمن الحزمة.

الموقع المنشور: <https://ym6777890-design.github.io/karam/>

## التشغيل المحلي

```sh
npm install
npm run dev
```

أنشئ نسخة الإنتاج المحلية بالأمر `npm run build`.

بيانات الموقع والأعمال والخدمات والتجهيزات وروابط التواصل مركزية في `src/data/portfolio.ts`. الصور محفوظة محليًا داخل `public/assets/`.

لإنشاء نسخة GitHub Pages:

```sh
npm run build:pages
```

يبني سير العمل `.github/workflows/deploy.yml` نسخة الموقع تلقائيًا عند الدفع إلى `main`.
