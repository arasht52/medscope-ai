# Phase 4.5 — گزارش پوشش تصویری (Image Coverage Report)

تاریخ: 2026-11-28 | شاخه: `content/real-images-pilot` | Baseline HEAD: `546176474…` | بدون commit/push.

## پوشش: قبل و بعد (نهایی، پس از اصلاحات)

| ماژول | موضوع | عکس واقعی — قبل | بعد | بدونِ عکس — بعد |
| --- | --- | --- | --- | --- |
| هیستولوژی | ۲۵ | ۰ | **۲۴** | ۱ (spongy-bone) |
| پاتولوژی | ۱۶۲ | ۳۰ | **۱۲۶** | ۳۶ |
| فارماکولوژی | ۱۰۲ | ۰ | ۰ (لازم نیست) | — |
| **مجموع** | — | **۳۰** | **۱۵۰** | ۳۷ |

**سه نوع پوشش (جدا):** اسمی = **۱۵۰** · علمیِ تأییدنشده (PENDING) = **۱۲۰** · قابل‌انتشار (production) = **۳۰**.

تصاویرِ جدیدِ Phase 4.5: **۱۲۰** PENDING (۲۴ هیستولوژی + ۹۶ پاتولوژی)؛ ۴ جایگزین + ۲ detach در مرحلهٔ اصلاح.

## هیستولوژی (۲۳/۲۵)
۵ اپیتلیوم + pseudostratified + keratinized-skin + هیالین/الاستیک/فیبروکارتیلاژ + استخوانِ متراکم + چربی + همبندِ شل/متراکم + عضلهٔ اسکلتی/قلبی/صاف + عصبِ محیطی + گرهِ لنفی + کورپوسکلِ کلیوی + پوستِ ضخیم + مخاطِ رودهٔ باریک + لوبولِ کبدی. (cardiac از خاکستری به رنگی ارتقا یافت.)
باقی: **spongy-bone، pulmonary-alveoli** (نیافته).

## پاتولوژی (۳۰ → ۱۲۶) — ۸ Batch به ترتیبِ اولویت
| Batch | دسته | افزوده |
| --- | --- | --- |
| P1 | General Pathology + Hematologic & Lymphoid | ۸ |
| P2 | Renal | ۱۰ |
| P3 | GI + Hepatobiliary | ۱۳ |
| P4 | Respiratory + Cardiovascular | ۱۹ |
| P5 | Nervous System | ۷ |
| P6 | Endocrine | ۸ |
| P7 | Musculoskeletal | ۷ |
| P8 | Female + Male Reproductive | ۱۵ |
| **مجموع** | | **۸۷** (+ ۹ پارک‌شده = ۹۶ افزایشِ پاتولوژی) |

رنگ‌آمیزی‌ها شاملِ H&E، IHC (CD10، calretinin، chromogranin، HMB-45)، Prussian blue، نقرهٔ MPAS، Wright-Giemsa، Congo red و نماهای گراس — مطابق اجازهٔ دستور برای روش‌های غیرِ H&E با ثبتِ صحیح.

## روش و کنترلِ کیفیت
- هر Batch: انتخابِ خودکارِ عنوان‌محور → تأییدِ مجوزِ هر فایل از Commons API → **QAِ بصریِ montage** → ردِ تطابق‌های اشتباه.
- پس از هر Batch: `npm test` (۲۷/۲۷) + `vite build` (exit 0).

## ایمنی
- همه `PENDING_HUMAN_VALIDATION`، study-only، خارج از آزمون‌ها.
- عکس‌های مطالعه‌ایِ پاتولوژی production-excluded (فیلترِ vite) تا اعتبارسنجی.
- بدونِ AI/ساختگی/نامرتبط؛ فایل‌ها دست‌نخورده؛ واترمارک‌ها حفظ؛ شناسه/کلیدها بدون تغییر.
- اصلاحاتِ ممیزیِ بخش A اعمال شد (provenance صادقانه، انسجامِ مصرف‌کننده‌ها، رفعِ تناقضِ stain).

## شکاف‌ها
`PHASE4_5_NOT_FOUND_REGISTER.json` (۳۲ موضوع با دلیل) + ۱۲ تصویرِ flag‌شده در `PHASE4_5_HUMAN_VALIDATION_REQUIRED.md`.
