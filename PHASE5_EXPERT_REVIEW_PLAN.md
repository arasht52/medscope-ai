# Phase 5 — Expert Review Plan (Human Expert Validation)

تاریخ: 2026-11-28 | شاخه: `content/real-images-pilot` | Baseline HEAD: `4a1af04`
وضعیت: **AUTHORIZED FOR PREPARATION** — بدون ممیزیِ خودکار، بدون commit/push/deploy/public release.

## ۱) هدف
آماده‌سازیِ یک نسخهٔ خصوصی و سه بستهٔ ارزیابیِ استاندارد برای اعتبارسنجیِ **مستقلِ انسانی** محتوای علمی، تصاویر و کیفیتِ آموزشیِ MedScope AI. هیچ تأییدی توسط سیستم انجام نمی‌شود؛ تمام تأییدها باید توسط متخصصِ انسانی ثبت شوند.

## ۲) دامنه (مطابق نسخهٔ `4a1af04`)
| ماژول | موضوع | تصویرِ واقعی | سؤالِ متنی |
| --- | --- | --- | --- |
| Histology | ۲۵ | ۲۴ | ۳۰ |
| Pharmacology | ۱۰۲ | ۰ (الزامی نیست) | ۶۰ |
| Pathology | ۱۶۲ | ۱۲۶ (۳۰ قدیمی + ۹۶ جدید) | ۲۹۳ |
| **مجموع** | **۲۸۹** | **۱۵۰** | **۳۸۳** |

- تصاویرِ در انتظارِ تأیید علمی (PENDING): **۱۲۰** · قابلِ انتشار (production): **۳۰** · مجاز در آزمون (pathology quiz): **۲۴** · Histology Image Quiz: **غیرفعال**.
- **۳۷ موضوعِ فاقدِ تصویر** در Backlog باقی می‌مانند (خارج از دامنهٔ تأییدِ تصویر؛ در `PHASE4_5_NOT_FOUND_REGISTER.json`).

## ۳) بسته‌های ارزیابی
سه بستهٔ مستقل، هر کدام Excelِ قابل‌تکمیل + معیارها (sheetِ README):
- `PHASE5_HISTOLOGY_REVIEW.xlsx` — Topics (۲۵) · Images (۲۴) · Questions (۳۰).
- `PHASE5_PHARMACOLOGY_REVIEW.xlsx` — Topics (۱۰۲) · Questions (۶۰).
- `PHASE5_PATHOLOGY_REVIEW.xlsx` — Topics (۱۶۲) · Images (۱۲۶) · Questions (۲۹۳).

رجیسترِ ماشینیِ تجمیعی: `PHASE5_MASTER_REVIEW_REGISTER.json` (همهٔ رکوردها با شناسهٔ اصلیِ قابل‌ردیابی، پیش‌فرضِ `NOT REVIEWED`).

## ۴) فرآیند
1. متخصص فایلِ Excelِ تخصصِ خود را باز می‌کند (یا هر سه).
2. برای هر ردیف (موضوع/سؤال/تصویر): ستون‌های بازبینی را پر می‌کند؛ `Final Verdict` تا پیش از بازبینی روی `NOT REVIEWED` می‌ماند.
3. نسخهٔ خصوصیِ محلی (readiness) برای دیدنِ تصاویر و توضیحاتِ فارسی اجرا می‌شود.
4. یافته‌ها (به‌ویژه CRITICAL/MAJOR) ثبت و با منبع مستند می‌شوند.
5. نتایج به تیم بازگردانده می‌شود؛ اصلاحاتِ علمی با سابقهٔ قبل/بعد + منبع + هویتِ بازبین اعمال می‌شوند (Phase بعدی).

## ۵) موارد نیازمند توجهِ ویژه (از Phase 4 و 4.5)
- **Pharmacology (Phase 4):** شکاف‌های مستندسازیِ تداخلات — به‌ویژه `ivermectin` (interactions = EVIDENCE INSUFFICIENT) و فیلدهای دارای شاهدِ INTERNAL؛ در ستونِ «Special Review» علامت‌گذاری و در `PHASE4_HUMAN_EXPERT_REVIEW_REQUIRED.md` مستند شده‌اند.
- **Pathology/Histology (Phase 4.5):** ۸ تصویرِ flag‌شده (برچسبِ درون‌پیکسل/composite/کیفیت) + ماهیتِ ماشین‌انتخابِ ۸۷ تصویرِ جدید؛ در `PHASE4_5_HUMAN_VALIDATION_REQUIRED.md`.
- همهٔ ۱۲۰ تصویرِ PENDING نیازمندِ تأییدِ موضوع/کفایتِ آموزشی‌اند.

## ۶) خروجی‌ها
`PHASE5_EXPERT_REVIEW_PLAN.md` · `PHASE5_HISTOLOGY_REVIEW.xlsx` · `PHASE5_PHARMACOLOGY_REVIEW.xlsx` · `PHASE5_PATHOLOGY_REVIEW.xlsx` · `PHASE5_MASTER_REVIEW_REGISTER.json` · `PHASE5_REVIEWER_GUIDE.md` · `PHASE5_PRIVATE_REVIEW_READINESS.md` · `PHASE5_RELEASE_GATES.md`.

**وضعیت تحویل: READY FOR HUMAN REVIEWERS.**
