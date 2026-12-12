# Phase 5.2 — Technical QA Report

تاریخ: 2026-11-29 | Baseline HEAD: `4a1af04` | تغییرات uncommitted

## نتایج QA
| کنترل | نتیجه |
| --- | --- |
| `npm test` (node --test) | **۲۷ / ۲۷ pass** |
| `npm run build` (vite) | **exit 0 (PASS)** |
| `git diff --check` | **پاک** (فقط هشدارِ بی‌ضررِ CRLF) |
| اعتبار JSON (pharmacology/histology/questions) | **معتبر** (پس از درج، json.loads موفق) |
| یکتاییِ شناسهٔ سؤال و دارو | **یکتا** |
| حفظِ سؤالاتِ موجود (۳۸۳) | **بدون تغییر** — بانک‌ها فقط append شدند (۰ حذف)؛ هر ID/کلید/متنِ موجود حفظ شد |
| حفظِ شناسه/کلیدِ پاسخِ موجود | **بله** |
| تصاویر و provenance | **دست‌نخورده** |
| رندرِ محتوای جدید (نمونه: atropine) | **موفق** — دستهٔ Autonomic، بخش‌ها و disclaimer ایمنی رندر شد |
| شمارش‌های اپ (home) | **خودکار به ۱۰۸ دارو / ۲۹۵ مبحث به‌روز شد** |

## تغییرات فنی
- `src/data/pharmacology.json`: +۶ داروی جدید (درجِ رشته‌ایِ کم‌diff؛ ۱۸۶+/۱−) + ۴ دستهٔ جدید.
- `src/pages/Quiz/data/pharmacologyQuestions.json`: +۶۱ سؤال (۵۵ پوشش + ۶ داروی جدید).
- `src/pages/Quiz/data/histologyQuestions.json`: +۷ سؤال.
- تست‌ها (رفعِ رگرسیونِ مشروع): `shared-study.jsx` (۱۰۲→۱۰۸ دارو، ۳۸۳→۴۵۱ سؤال)، `image-review.jsx` (۴۴۵→۴۵۱ پیام)، `academic-quiz.jsx` (نمرهٔ GI **count-agnostic** شد).

## رگرسیون‌ها
- رگرسیونِ `academic GI quiz` (به‌دلیل افزودنِ سؤالِ GI) شناسایی و با **داینامیک‌کردنِ محاسبهٔ نمره** (مستقل از تعدادِ ثابت، مطابقِ فرمولِ `ScoreSummary`) حل شد.
- هیچ رگرسیونِ باقی‌مانده‌ای وجود ندارد.

## سازگاری
React + Vite + Local JSON حفظ شد؛ بدونِ وابستگیِ جدید، بدونِ تغییرِ معماری/UI/navigation، بدونِ تغییرِ schema به‌صورتِ شکننده (فیلدهای `evidence_level`/`validation_status` روی رکوردهای جدیدِ دارو، additive و بی‌اثر بر مصرف‌کننده‌ها).
