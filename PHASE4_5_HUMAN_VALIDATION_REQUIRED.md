# Phase 4.5 — موارد نیازمند تأیید متخصص انسانی (Human Validation Required)

تاریخ: 2026-11-28 | شاخه: `content/real-images-pilot`

> ۱۲۰ تصویرِ جدید **مجوزشان مستقلاً تأیید شده** اما **موضوع/کفایتِ علمی/رنگ‌آمیزی/بزرگ‌نمایی هنوز تأیید نشده**. همگی study-only، خارج از همهٔ آزمون‌ها، و از production خارج‌اند تا تأیید.

## الف) تطابق‌های اشتباه — رسیدگی‌شده در این مرحله (Task 1)
| موضوع | اقدام |
| --- | --- |
| polycystic-kidney-disease | **جایگزین** با گراسِ ADPKD |
| brain-abscess | **جایگزین** با H&Eِ آبسهٔ مغزی |
| fibroadenoma-breast | **جایگزین** با هیستولوژی (به‌جای سیتولوژیِ FNA) |
| invasive-breast-carcinoma | **جایگزین** با IDCِ اولیه (به‌جای متاستازِ گره) |
| duchenne-becker-muscular-dystrophy | **detach** (Calpainopathy)؛ فایل حفظ شد |
| viral-encephalitis | **detach** (سیتولوژیِ CSF)؛ فایل حفظ شد |
| cryptorchidism | **نگه‌داری + توضیح** (ندول سلول سرتولی = یافتهٔ کریپتورکیدیسم) |

## ب) موارد باقی‌مانده برای بازبینیِ متخصص (تطابقِ علمی دارند، فقط بازبینی/کیفیت/آزمون)
- **برچسبِ درون‌پیکسل (quiz-ineligible):** cardiac-muscle، hodgkin-lymphoma، nephrosclerosis-renal-artery-stenosis، myocarditis-pericarditis.
- **Composite چندپنلی:** medullary-anaplastic-thyroid-carcinoma، dilated-cardiomyopathy.
- **کیفیت/نوع:** pneumoconiosis (پلیتِ تاریخیِ خاکستری)، oral-mucosal-lesions (واترمارکِ نویسنده — حفظ شد).
- **عمومی:** ۸۷ پاتولوژیِ منبع‌یابیِ جدید **ماشین‌انتخاب بر اساس عنوان** بودند با QAِ بصریِ montageِ هر Batch؛ تأییدِ نهاییِ موجودیت و کفایتِ آموزشیِ هر تصویر نیازمند پاتولوژیست است. رنگ‌آمیزی/بزرگ‌نمایی عمداً `null` (حدس زده نشد).

## ج) تأیید مالک (owner-gated)
- **commit:** کامیتِ محلیِ Phase 4.5 انجام شد (`a02d2791fcf5d00860b7d5071193771d45127736`؛ بدون push). اصلاحاتِ بعدیِ ناشی از بازبینیِ متخصص در فازِ اعمال با تأیید مالک کامیت می‌شوند.
- **خروج از production exclusion:** پس از اعتبارسنجیِ علمی، تغییرِ `scientificValidation` به مقدارِ تأییدشده (یا حذف از فیلتر) تا تصاویر در production نمایش یابند.
- **ورود به آزمون:** نیازمندِ تأییدِ علمی + تصمیمِ مالک؛ فعلاً Pathology Image Quiz روی ۲۴، Histology Image Quiz غیرفعال.

## د) Backlog — موضوعاتِ بدونِ تصویرِ معتبر (۳۷)
کامل در `PHASE4_5_NOT_FOUND_REGISTER.json`: هیستولوژی (۱: spongy-bone)؛ پاتولوژی (۳۶): مفهومی/overview، نیازمندِ EM/IF/رنگِ خاص، یا گراس/اتوپسیِ نیافته. برای هیچ‌کدام تصویرِ نامرتبط جایگزین نشد. نیازمندِ منبع‌یابیِ دستیِ متخصص (بدونِ تکرارِ خودکارِ نامحدود).

## ه) یادداشت حقوقی
تصاویرِ CC BY / CC BY-SA از طریق `ImageAttribution` سازنده + لینکِ منبع/فایل/مجوز را نمایش می‌دهند (رندر در موبایل تأیید شد). CC0/PD منبعشان ثبت شده. هیچ واترمارکی حذف نشد.
