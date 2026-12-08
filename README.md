# NOVA PRIME

واجهة تعريفية أولية لوكالة NOVA PRIME باستخدام React وVite.

## التشغيل
1. ثبّت Node.js.
2. افتح المجلد في VS Code.
3. نفّذ `npm install`.
4. نفّذ `npm run dev`.

## النشر على GitHub Pages
المستودع يجب أن يكون اسمه `nova-prime` لأن قيمة `base` في `vite.config.ts` مضبوطة عليه.
فعّل GitHub Actions من Settings > Pages > Build and deployment واختر GitHub Actions.

ملاحظة: صفحة الإدارة وربط Supabase يحتاجان إعداد قاعدة البيانات ومفاتيح المشروع لاحقاً. لا تضع Service Role Key داخل الواجهة.
