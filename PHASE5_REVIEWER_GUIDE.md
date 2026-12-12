# Phase 5 — Reviewer Guide (راهنمای متخصص بازبین)

ممنون از بازبینیِ تخصصیِ MedScope AI. این راهنما نحوهٔ تکمیلِ بسته‌های ارزیابی را توضیح می‌دهد.

## پیش از شروع
- فایلِ Excelِ تخصصِ خود را باز کنید: `PHASE5_HISTOLOGY_REVIEW.xlsx`، `PHASE5_PHARMACOLOGY_REVIEW.xlsx`، یا `PHASE5_PATHOLOGY_REVIEW.xlsx`.
- برای دیدنِ تصاویر، توضیحاتِ فارسی و متادیتا، نسخهٔ خصوصیِ محلی را طبقِ `PHASE5_PRIVATE_REVIEW_READINESS.md` اجرا کنید.
- شناسهٔ هر رکورد (`Record ID`) به شناسهٔ اصلیِ موضوع/سؤال نگاشت شده است — **آن را تغییر ندهید**.

## ساختار هر فایل
- **README** — معیارها، وضعیت‌های مجاز، و دروازه‌های پذیرش.
- **Topics** — یک ردیف برای هر موضوع.
- **Images** — یک ردیف برای هر تصویرِ واقعی (Histology/Pathology). ستون‌های PENDING / Production-eligible / Quiz-eligible وضعیت فعلی را نشان می‌دهند.
- **Questions** — یک ردیف برای هر سؤالِ چندگزینه‌ای (متنِ فارسی، گزینه‌ها، پاسخِ صحیح، توضیح).

## ستون‌های بازبینی (برای هر ردیف)
Reviewer · Reviewer Specialty · Review Date · **Scientific Accuracy** · **Educational Quality** · **Terminology Accuracy** · **Image Suitability** · **Assessment Suitability** · **Severity** · Exact Issue · Proposed Correction · Supporting Reference · **Final Verdict**.

### مقادیرِ مجاز (از منوی کشویی)
- **Final Verdict:** NOT REVIEWED · APPROVED · APPROVED WITH MINOR CORRECTIONS · MAJOR CORRECTION REQUIRED · REJECTED · EVIDENCE INSUFFICIENT · NOT APPLICABLE.
- **Severity:** CRITICAL · MAJOR · MINOR.
- **رتبهٔ هر معیار:** OK · MINOR ISSUE · MAJOR ISSUE · CRITICAL ISSUE · N/A.

> هیچ رکوردی پیشاپیش APPROVED نیست؛ همه `NOT REVIEWED`اند. فقط پس از بازبینی تغییر دهید.
> **محتوای `NOT REVIEWED` یا `EVIDENCE INSUFFICIENT` به‌صورت پیش‌فرض معتبر یا آمادهٔ انتشار تلقی نمی‌شود** و تا ثبتِ تأییدِ متخصص خارج از دامنهٔ انتشار است.

## قواعد ثبتِ ایراد
- هر ایرادِ علمی را در `Exact Issue` دقیق بنویسید، در `Proposed Correction` اصلاحِ پیشنهادی را، و در `Supporting Reference` منبعِ معتبر (مقاله/کتابِ مرجع) را ذکر کنید.
- هر اصلاحِ علمی باید **قبل/بعد، دلیل، منبع و هویتِ بازبین** داشته باشد (شرطِ اعمال در فازِ بعد).
- اگر شواهد کافی نیست: `EVIDENCE INSUFFICIENT`.

## معیارهای تخصصی
- **Histology:** شناساییِ بافت، ویژگی‌های میکروسکوپی، محل‌های آناتومیک، سرنخ‌های تشخیصی، اشتباهاتِ رایج، ارتباطِ تصویر، رنگ‌آمیزی/بزرگ‌نمایی، صحتِ آموزشی، توضیحاتِ فارسی، صحتِ سؤال/پاسخ.
- **Pharmacology:** دستهٔ دارویی، مکانیسم، اندیکاسیون‌ها، عوارض، موارد منع، تداخلات، نکاتِ امتحانی، اختصاصیتِ فرآورده/حوزه، صحتِ سؤال/پاسخ، انطباقِ ایمنیِ دارویی.
- **Pathology:** صحتِ علمی، پاتوژنز، مورفولوژی، اصطلاح‌شناسی، تطابقِ تصویر-موضوع، کفایتِ آموزشیِ تصویر، ویژگی‌های افتراقی، صحتِ سؤال/پاسخ، مناسب‌بودن برای آزمون.

## نکاتِ مهمِ وضعیتِ تصاویر
- **PENDING = YES:** تصویرِ جدیدِ Phase 4.5 که هنوز تأیید نشده؛ در آزمون نیست و در production نمایش داده نمی‌شود.
- **Production-eligible = YES (۳۰ تصویر):** فقط تصاویرِ قدیمیِ تأییدشدهٔ آزمون؛ در build عمومی هستند.
- **Quiz-eligible = YES (۲۴ تصویر):** فقط تصاویری که در آزمونِ تصویریِ پاتولوژی فعال‌اند.
- **تأییدِ علمیِ تصویر به‌تنهایی مجوزِ ورود به آزمون نیست** — تصمیمِ جداگانهٔ مناسب‌بودن برای آزمون لازم است (`Assessment Suitability`).
- ستونِ `Phase4.5 Flag` تصاویرِ دارای برچسبِ درون‌پیکسل/composite/کیفیتِ نیازمندِ توجه را نشان می‌دهد.

## Backlog
۳۷ موضوعِ فاقدِ تصویرِ معتبر در `PHASE4_5_NOT_FOUND_REGISTER.json` فهرست شده‌اند و خارج از دامنهٔ تأییدِ تصویرند (نیازمندِ منبع‌یابیِ تخصصی در آینده).
