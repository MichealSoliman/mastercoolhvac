# خطة تنفيذ SEO – ماستر كوول (mastercoolhvac.com)

- تاريخ الإعداد: 2026-11-15
- المرجع: تقرير تدقيق SEO الشامل (https://claude.ai/artifact/6hu7X7o3yKphYMeeUu6haA)
- الحالة: **خطة فقط. لم يتم تعديل أي ملف من ملفات الموقع.** كل مهمة تحتاج موافقة صريحة قبل تنفيذها.

---

## 1. ملخص حالة الموقع

| البند | الحالة الحالية (من الكود) |
| --- | --- |
| نوع الموقع | HTML ثابت + Tailwind، مستضاف على Apache (.htaccess)، مستودع git على GitHub |
| الصفحات القابلة للفهرسة | 30 صفحة، كلها في sitemap.xml، Canonical ذاتي صحيح، H1 واحد لكل صفحة |
| robots.txt | مفتوح بالكامل + رابط sitemap |
| أخطر المشاكل | نموذج تواصل لا يرسل بيانات، بريد شركة أخرى (smartcool)، تقييمات Schema غير موثقة، لا يوجد أي قياس (GA4) |
| مشاكل المحتوى | /about/ مكررة 89% من الرئيسية، مقال المعايير مكرر 71% من صفحة الفك والتركيب، صفحة حي الصفا مكررة 58% |
| الأداء | صورة هيرو JPG بحجم 915KB، 4 ملفات CSS حاجبة، style.css مكرر في صفحتين |
| بيانات غير متاحة حالياً | Google Search Console، Google Business Profile، PageSpeed الفعلي، أحجام البحث |

**قاعدة عامة:** كل ما يمس Title أو H1 أو المحتوى الرئيسي لأي صفحة مؤجل حتى تصل بيانات GSC. المرحلة الأولى تقتصر على إصلاحات لا تؤثر على الترتيب (الفوتر، Schema، JavaScript، النموذج، الروابط المكسورة، القياس).

---

## 2. قواعد حماية SEO (إلزامية في كل المهام)

1. ممنوع تغيير أي URL.
2. ممنوع حذف أي صفحة.
3. ممنوع تنفيذ أي Redirect (بما فيها الحالات المقترحة في قسم Cannibalization، تبقى مؤجلة حتى قرار منفصل).
4. ممنوع تغيير Title أو H1 لأي صفحة مصنفة «محمية» أو «رابحة» في الجدول 7.
5. ممنوع تغيير Canonical دون سبب موثق في هذا الملف.
6. ممنوع حذف أي محتوى قبل مراجعة بيانات الصفحة في GSC.
7. ممنوع اختراع أي معلومة عن الشركة.
8. ممنوع نشر أي تقييم أو سعر أو ضمان أو اعتماد غير مؤكد من الإدارة.
9. مهمة واحدة = commit واحد = نشر واحد، مع تسجيل تاريخ النشر في سجل التغييرات (القسم 11).
10. لا تُنفذ مهمتان تمسان نفس الصفحة في نفس الأسبوع، حتى يمكن معرفة أثر كل تعديل.

---

## 3. المرحلة صفر: حماية الموقع وجمع البيانات

لا يبدأ أي تعديل قبل اكتمال T0.1 وT0.2 وT0.3 على الأقل.

| # | المهمة | المنفذ | المخرجات |
| --- | --- | --- | --- |
| T0.1 | نسخة احتياطية كاملة | Claude (بعد موافقتك) + أنت للنسخة على الاستضافة | git tag باسم `seo-baseline-2026-11` على الـ commit الحالي (1b72eef) + أرشيف zip للمجلد في مكان خارج المشروع + نسخة من ملفات الاستضافة الحية (أنت) |
| T0.2 | جرد الصفحات الحالية | Claude | جدول 30 صفحة (موجود في التقرير) يُحفظ كملف baseline: Title، Description، H1، Canonical، عدد الكلمات، Schema لكل صفحة |
| T0.3 | استخراج بيانات GSC | أنت | الملفات المطلوبة في القسم 9 |
| T0.4 | تحديد الصفحات والكلمات الرابحة | Claude (بعد T0.3) | تصنيف كل صفحة: رابحة / فرصة (مراكز 4–20) / ضعيفة / بلا بيانات |
| T0.5 | تحديد الصفحات المحمية مؤقتاً | Claude + موافقتك | تحديث الجدول 7 بناءً على T0.4 |
| T0.6 | قياس PageSpeed للموبايل | أنت (أو Claude إن سمحت باستخدام PageSpeed API العام) | تقارير PSI للجوال: الرئيسية + /ac-cleaning-jeddah/ + /ac-maintenance-in-jeddah/ + /ac-removal-installation-jeddah/ + /freon-charging-jeddah/ |
| T0.7 | تسجيل الحالة قبل التعديل | Claude | لقطة: نتائج سكربت الروابط (1 رابط مكسور حالياً)، نتائج سكربت التكرار، Rich Results Test للرئيسية و3 صفحات خدمات، أخطاء Console |
| T0.8 | التحقق من سلوك الخادم | أنت أو Claude عبر curl | استجابة www مقابل بدون www، /about مقابل /about/، http مقابل https، صفحة 404 تعيد كود 404 فعلاً |

---

## 4. قائمة المهام الكاملة

الخطورة: Critical / High / Medium / Low. «الاعتماديات» = ما يجب أن يتوفر قبل البدء.

### المرحلة 1: أخطاء حرجة (لا تمس Title/H1/المحتوى)

| # | المشكلة | الملفات المتأثرة | الحل | الخطورة | الاعتماديات | الاختبار | Rollback |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1.1 | بريد شركة أخرى `info@smartcool.com` في الفوتر | about/index.html، services/index.html، ac-removal-installation-jeddah/index.html، window-ac-installation-jeddah/index.html (سطران في كل ملف) | استبداله بـ `info@mastercoolhvac.com` (المستخدم في باقي الصفحات) | Critical | T0.1 + تأكيدك أن info@mastercoolhvac.com بريد يعمل | `grep smartcool` = 0 نتيجة، فتح رابط mailto في المتصفح | `git revert` للـ commit |
| T1.2 | نموذج التواصل لا يرسل بيانات (`action="tel:"` وحقول بلا name) | contact/index.html (+ assets/js/script.js إذا احتاج) | خياران حسب قرارك: (أ) نموذج يبني رسالة واتساب من الحقول ويفتح wa.me — بدون خادم. (ب) ربطه بخدمة نماذج خارجية | Critical | قرارك بين (أ) و(ب) | إرسال تجريبي من جوال ومن كمبيوتر، والتأكد من وصول الرسالة | `git revert` |
| T1.3 | تقييمات Schema غير موثقة (AggregateRating 4.9 بأعداد 184 / 1,480 / 580) | ac-cleaning-prices-jeddah/index.html، ac-maintenance-in-jeddah/index.html، duct-installation-jeddah/index.html | حذف كتل AggregateRating من JSON-LD فقط (لا يُمس النص الظاهر) | Critical | T0.1 + تأكيدك أن الأرقام غير موثقة (أو تزويدي بالعدد الحقيقي) | Rich Results Test بلا أخطاء، JSON صالح | `git revert` |
| T1.4 | 3 مراجعات Review بأسماء أشخاص في Schema | index.html | حذف كتل Review من JSON-LD ما لم تؤكد أنهم عملاء حقيقيون وافقوا على النشر | Critical | تأكيدك | Rich Results Test، JSON صالح | `git revert` |
| T1.5 | لا يوجد أي قياس | كل ملفات HTML الـ 31 (إضافة وسم في head) | إضافة GA4 (أو GTM) + أحداث `click_call` و`click_whatsapp` | Critical | معرّف GA4 منك (Measurement ID) | GA4 DebugView يسجل الأحداث من 3 صفحات | `git revert` (إزالة الوسم) |
| T1.6 | script.js يتوقف بخطأ في 9 صفحات (`#testimonials-carousel` و`#contact-form` غير موجودين) | assets/js/script.js فقط | فحص وجود العنصر قبل استخدامه (null-check) في كل الأقسام | High | لا شيء | Console بلا أخطاء في الصفحات الـ 9، زر الصعود وقائمة الجوال تعمل | `git revert` |
| T1.7 | رابط داخلي مكسور | areas/split-ac-maintenance-alsalamah-jeddah/index.html | تصحيح `/split-ac-maintenance-alsalamah-jeddah/` إلى `/areas/split-ac-maintenance-alsalamah-jeddah/` | High | لا شيء | سكربت الروابط = 0 مكسور | `git revert` |
| T1.8 | ErrorDocument 500 يشير لملف غير موجود | .htaccess | حذف السطر أو إنشاء 500.html بسيطة بـ noindex | Low | T0.8 | طلب صفحة خطأ تجريبية | `git revert` |

### المرحلة 1-ب: توحيد البيانات المحلية (تعتمد على معلوماتك)

| # | المشكلة | الملفات المتأثرة | الحل | الخطورة | الاعتماديات | الاختبار | Rollback |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1.9 | عناوين مختلفة في Schema (الصفا / Jeddah / الروضة) | index.html، about/index.html، services/index.html، areas/ac-company-rawda-jeddah/index.html | عنوان واحد مطابق لـ GBP، أو حذف streetAddress إذا كانت الشركة Service Area | High | **إجابتك عن المقر** + بيانات GBP | Rich Results Test، مقارنة مع GBP | `git revert` |
| T1.10 | كيان الشركة مكرر ومتضارب في كل صفحة | كل الصفحات التي تحتوي HVACBusiness/Organization (25 صفحة) | كيان HVACBusiness واحد بـ `@id` ثابت في الرئيسية، وباقي الصفحات تشير إليه (provider) | High | T1.9 | Schema Validator لكل صفحة، لا تحذيرات | `git revert` |
| T1.11 | ساعات العمل 24/7 في Schema (17 صفحة) | نفس صفحات T1.10 | مطابقة الساعات الحقيقية | Medium | تأكيدك للساعات | مقارنة مع GBP | `git revert` |
| T1.12 | sameAs لحسابات Facebook/Instagram/Twitter غير متحقق منها | index.html، about/index.html | إبقاء الموجود فعلاً + إضافة رابط GBP | Medium | روابط الحسابات الحقيقية | فتح كل رابط | `git revert` |

### المرحلة 2: تحسين الصفحات الحالية (بعد بيانات GSC فقط)

| # | المشكلة | الملفات المتأثرة | الحل | الخطورة | الاعتماديات | الاختبار | Rollback |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T2.1 | اسم العلامة «ماستر كول» (74 مرة في 12 ملفاً) | index.html، about، services، ac-cleaning-prices، ac-maintenance-in، ac-removal-installation، areas/ac-installation-al-safa، blog/criteria-ac-removal-installation، duct-ac-cleaning-maintenance، freon-charging، split-ac-installation، window-ac-installation | توحيده إلى «ماستر كوول» (لا يمس Title/H1) | High | T0.4 | grep = 0، فحص بصري | `git revert` |
| T2.2 | H2 من القالب (الهيدر/الفوتر) في 20 صفحة | أغلب صفحات الخدمات والمقالات | تحويل عناوين الهيدر/الفوتر من h2 إلى عنصر غير عنواني بنفس التنسيق | Medium | T2.1 | مقارنة بصرية قبل/بعد، أول H2 موضوعي | `git revert` |
| T2.3 | /about/ مكررة 89% من الرئيسية | about/index.html | إعادة كتابة المحتوى بمعلومات حقيقية فقط (التأسيس، الفريق، السجل، الصور). Title/H1 يبقيان إن كانت الصفحة رابحة | High | معلومات الشركة (القسم 9) + T0.4 | سكربت التكرار: تطابق مع الرئيسية < 15% | `git revert` |
| T2.4 | مقال المعايير مكرر 71% من صفحة الخدمة | blog/criteria-ac-removal-installation-jeddah/index.html | إعادة كتابته كدليل معلوماتي حقيقي (قائمة فحص، أسئلة للشركة) مع رابط واحد لصفحة الخدمة. **لا Redirect** | High | T0.4 (هل للمقال زيارات؟) | تطابق < 20%، مراقبة ظهور صفحة الخدمة للكلمة | `git revert` |
| T2.5 | صفحات الأحياء بنمط Doorway | areas/ac-installation-al-safa-jeddah، areas/split-ac-maintenance-alsalamah-jeddah، areas/ac-cleaning-alnahdah-jeddah، areas/ac-company-rawda-jeddah | إضافة محتوى محلي حقيقي (مشاريع في الحي، طبيعة المباني، مدة الوصول). البداية بالصفا | High | صور ومشاريع حقيقية من كل حي + T0.4 | تطابق < 20% مع أي صفحة أخرى | `git revert` |
| T2.6 | 3 مقالات شبه يتيمة | blog/ac-freon-leak-detection-charging-jeddah، blog/ac-copper-piping-installation-guide-jeddah، blog/how-to-reduce-ac-electricity-bill-jeddah (الهدف) + freon-charging-jeddah، copper-piping-installation-jeddah، ac-cleaning-jeddah، ac-maintenance-in-jeddah، split-ac-installation-jeddah، blog/split-ac-weak-cooling-causes (المصدر) | إضافة روابط سياقية داخل النص (3 روابط واردة لكل مقال) | Medium | لا شيء | سكربت الروابط: كل مقال ≥ 3 روابط واردة | `git revert` |
| T2.7 | صفحات خدمات ضعيفة الربط | window-ac-installation-jeddah، duct-installation-jeddah، areas/ac-company-rawda-jeddah، blog/health-benefits-ac-cleaning-jeddah | روابط سياقية من المحاور (جدول قسم I في التقرير) | Medium | لا شيء | ≥ 6 روابط واردة لكل صفحة | `git revert` |
| T2.8 | زوايا مقالي الفريون والنحاس تنافس صفحات الخدمة | blog/ac-freon-leak-detection-charging-jeddah، blog/ac-copper-piping-installation-guide-jeddah | تعديل الزاوية للمعلوماتية ونقل الأسعار لصفحة الخدمة. يمس Title/H1 للمقال فقط إذا لم يكن رابحاً | Medium | T0.4 | مراقبة GSC 28 يوماً | `git revert` |
| T2.9 | حشو الكلمات | index.html، services، split-ac-cleaning-jeddah، copper-piping-installation-jeddah، blog/how-to-choose-ac-company-jeddah، about | مراجعة لغوية تدريجية للنص (صفحة في الأسبوع)، دون مس Title/H1 للرابحة | Medium | T0.4 | استقرار الترتيب 4 أسابيع بعد كل صفحة | `git revert` |
| T2.10 | ادعاءات غير موثقة (15 عاماً، وزارة الصحة، 100%، ضمانات متضاربة، 30/60 دقيقة، خصومات) | حسب جدول E-E-A-T في التقرير (أغلب الصفحات) | تصحيح أو حذف كل ادعاء حسب إجابتك | High | **إجاباتك على القسم 9-ب** | grep لكل عبارة | `git revert` |
| T2.11 | Titles أطول من 60 حرفاً (26 صفحة) | الصفحات غير الرابحة فقط أولاً | اختبار تقصير Title على صفحات CTR المنخفض | Medium | T0.4 | CTR قبل/بعد 28 يوماً | `git revert` |
| T2.12 | صورة الهيرو 915KB | index.html، assets/css/style.css، assets/img/ | نسخة WebP/AVIF < 150KB بنفس الأبعاد (لا حذف للأصل) | High | T0.6 | PSI جوال: LCP قبل/بعد | `git revert` |
| T2.13 | CSS مكرر وحاجب | ac-cleaning-jeddah/index.html، ac-removal-installation-jeddah/index.html (style.css مرتين)؛ لاحقاً all.min.css وAOS في index، about، services | حذف التكرار، ثم تقليص Font Awesome | Medium | T0.6 | فحص بصري لكل صفحة + PSI | `git revert` |
| T2.14 | 4 صور بدون alt + بطاقات مقالات الرئيسية تستخدم الشعار كصورة | index.html، about/index.html، services/index.html | alt وصفي؛ صور حقيقية للبطاقات لاحقاً | Low | لا شيء | سكربت الصور: 0 بدون alt | `git revert` |
| T2.15 | HowTo Schema بلا فائدة | ac-cleaning-jeddah، ac-cleaning-prices-jeddah، ac-maintenance-in-jeddah | إبقاؤه (لا ضرر) أو حذفه لاحقاً | Low | لا شيء | — | — |
| T2.16 | FAQ Schema في /faq/ يغطي 6 من 55 سؤالاً + BreadcrumbList مفقود (النهضة، الأسئلة) | faq/index.html، areas/ac-cleaning-alnahdah-jeddah/index.html | إكمال Schema ليطابق النص الظاهر + Breadcrumb | Low | لا شيء | Rich Results Test | `git revert` |
| T2.17 | og:image = الشعار 600×600 | 22 صفحة | صورة 1200×630 لكل خدمة | Low | صور حقيقية | Facebook Sharing Debugger | `git revert` |
| T2.18 | القائمة المنسدلة مُحقنة بـ JS | assets/js/services-data.js + كل الصفحات | كتابة روابط الخدمات في HTML مباشرة | Medium | T2.2 | الروابط ظاهرة مع تعطيل JS | `git revert` |

### المرحلة 3: إنشاء الصفحات الناقصة

كل صفحة جديدة لا تُنشر إلا بمحتوى حقيقي مؤكد. لا تمس أي URL موجود.

| # | الصفحة | الكلمة الرئيسية | الخطورة/الأولوية | الاعتماديات | الاختبار | Rollback |
| --- | --- | --- | --- | --- | --- | --- |
| T3.1 | /projects/ | أعمال ماستر كوول | High | 10+ مشاريع حقيقية بصور قبل/بعد | URL Inspection → Indexed خلال 14 يوماً | حذف الصفحة الجديدة من sitemap + noindex (لا 404 بعد الفهرسة) |
| T3.2 | /warranty/ | ضمان خدمات المكيفات | High | سياسة ضمان مكتوبة معتمدة | نفس | نفس |
| T3.3 | /central-ac-maintenance-jeddah/ | صيانة التكييف المركزي بجدة | High | تأكيد تقديم الخدمة + T0.4 (SERP overlap) | نفس | نفس |
| T3.4 | /ac-maintenance-prices-jeddah/ | أسعار صيانة المكيفات بجدة | High | قائمة أسعار معتمدة | نفس | نفس |
| T3.5 | /ac-installation-prices-jeddah/ | تكلفة تركيب مكيفات بجدة | Medium | قائمة أسعار معتمدة | نفس | نفس |
| T3.6 | /commercial-ac-maintenance-jeddah/ | صيانة مكيفات الشركات بجدة | Medium | تأكيد وجود عقود B2B | نفس | نفس |
| T3.7 | /cassette-concealed-ac-jeddah/ | مكيفات كاسيت ومخفي بجدة | Medium | تأكيد الخدمة | نفس | نفس |
| T3.8 | /privacy-policy/ | — | Medium | T1.2 (طريقة جمع البيانات) | نفس | نفس |
| T3.9 | صفحات أحياء جديدة (أبحر الشمالية أولاً) | شركة مكيفات حي X | Low (مؤجلة) | 3 من 5 شروط الحي (التقرير، قسم E) + نجاح T2.5 | تطابق < 20% | نفس |

### المرحلة 4: تطوير المحتوى

| # | المهمة | الأولوية | الاعتماديات |
| --- | --- | --- | --- |
| T4.1 | مقالان شهرياً من قائمة المواضيع المعلوماتية | Medium | اسم كاتب/فني حقيقي يظهر كمؤلف |
| T4.2 | مراجعة فنية لمعلومات R22 والادعاءات الصحية مع مصادر | High | فني/مهندس يراجع |
| T4.3 | تحديث ربع سنوي للأسعار مع «آخر تحديث» ظاهر | Medium | T3.4، T3.5 |
| T4.4 | صفحة مؤلف لكل كاتب | Low | T4.1 |

### المرحلة 5: Local SEO

| # | المهمة | الأولوية | الاعتماديات |
| --- | --- | --- | --- |
| T5.1 | تدقيق GBP بقائمة الفحص في التقرير (قسم H) | High | وصولك لـ GBP |
| T5.2 | نظام طلب مراجعات حقيقية عبر واتساب بعد كل خدمة | High | رابط مراجعة GBP |
| T5.3 | خريطة + رابط GBP في /contact/ | Medium | T1.9 |
| T5.4 | توحيد NAP في Apple Business Connect، Bing Places، الأدلة السعودية | Medium | T1.9 |

### المرحلة 6: السلطة والروابط

| # | المهمة | الأولوية |
| --- | --- | --- |
| T6.1 | روابط من موردين وشركاء حقيقيين | Medium |
| T6.2 | محتوى قابل للاقتباس (دليل الملوحة والمكيفات بجدة، جدول أسعار محدث) | Medium |
| T6.3 | تحليل المنافسين العشرة (منهجية التقرير، قسم G) | Medium |

### المرحلة 7: القياس والتحسين المستمر

| # | المهمة | الأولوية |
| --- | --- | --- |
| T7.1 | تقرير شهري: GSC + GA4 + مكالمات GBP | High |
| T7.2 | قاعدة التراجع: صفحة تفقد > 20% من نقراتها خلال 28 يوماً بعد تعديل (مع مراعاة الموسمية) → `git revert` | High |

---

## 5. ترتيب التنفيذ

```
T0.1 → T0.2 → T0.7 → T0.8           (حماية + لقطة الحالة الحالية، بدون انتظارك)
T1.1 → T1.6 → T1.7                  (لا تحتاج بيانات خارجية)
T1.2                                (بعد قرارك: واتساب أم خدمة نماذج)
T1.3 → T1.4                         (بعد تأكيدك أن التقييمات غير موثقة)
T1.5                                (بعد معرّف GA4)
T0.3 → T0.4 → T0.5 → T0.6           (عند وصول ملفات GSC وPSI منك)
T1.9 → T1.10 → T1.11 → T1.12        (بعد بيانات المقر وGBP)
T2.1 → T2.6 → T2.7 → T2.12 → T2.13  (منخفضة المخاطر)
T2.10 → T2.3 → T2.4 → T2.5          (بعد إجاباتك عن الادعاءات + محتوى حقيقي)
T2.2, T2.8, T2.9, T2.11, T2.14–T2.18
T3.x → T4.x → T5.x → T6.x           (بالتوازي مع T7 بعد أول شهر)
```

---

## 6. الملفات التي تحتاج إلى تعديل

| الملف | المهام |
| --- | --- |
| index.html | T1.4, T1.5, T1.9, T1.10, T1.11, T1.12, T2.1, T2.9, T2.12, T2.13, T2.14 |
| about/index.html | T1.1, T1.5, T1.9, T1.10, T2.1, T2.3, T2.10, T2.13, T2.14 |
| services/index.html | T1.1, T1.5, T1.9, T1.10, T2.1, T2.9, T2.13, T2.14 |
| contact/index.html | T1.2, T1.5, T5.3 |
| ac-cleaning-jeddah/index.html | T1.5, T1.10, T2.6, T2.10, T2.13 |
| ac-cleaning-prices-jeddah/index.html | T1.3, T1.5, T1.10, T2.1, T2.10 |
| ac-maintenance-in-jeddah/index.html | T1.3, T1.5, T1.10, T2.1, T2.6, T2.10 |
| ac-removal-installation-jeddah/index.html | T1.1, T1.5, T1.10, T2.1, T2.13 |
| window-ac-installation-jeddah/index.html | T1.1, T1.5, T1.10, T2.1, T2.7 |
| duct-installation-jeddah/index.html | T1.3, T1.5, T1.10, T2.7 |
| freon-charging-jeddah/index.html | T1.5, T1.10, T2.1, T2.6 |
| copper-piping-installation-jeddah/index.html | T1.5, T1.10, T2.6, T2.9 |
| split-ac-installation-jeddah/index.html | T1.5, T1.10, T2.1, T2.6 |
| duct-ac-cleaning-maintenance-jeddah/index.html, split-ac-cleaning-jeddah/index.html, split-ac-maintenance-jeddah/index.html | T1.5, T1.10, T2.1/T2.9 حسب الصفحة |
| areas/split-ac-maintenance-alsalamah-jeddah/index.html | T1.5, T1.7, T1.10, T2.5 |
| areas/ac-company-rawda-jeddah/index.html | T1.5, T1.9, T1.10, T2.5, T2.7 |
| areas/ac-installation-al-safa-jeddah/index.html, areas/ac-cleaning-alnahdah-jeddah/index.html | T1.5, T1.10, T2.1, T2.5, T2.16 |
| blog/* (7 مقالات) + blog/index.html | T1.5, T2.4, T2.6, T2.8 |
| faq/index.html, areas/index.html, 404.html | T1.5, T2.16 |
| assets/js/script.js | T1.6, T1.2 (حسب الخيار) |
| assets/js/services-data.js | T2.18 |
| assets/css/style.css, assets/img/ | T2.12, T2.13 |
| .htaccess | T1.8 |
| sitemap.xml | المرحلة 3 فقط (إضافة صفحات جديدة، لا حذف) |

---

## 7. تصنيف الصفحات

### 7-أ. الصفحات المحمية مؤقتاً (لا تغيير لـ Title/H1/المحتوى الرئيسي حتى بيانات GSC)

حتى وصول بيانات GSC، **كل الصفحات الـ 30 محمية** من تغيير Title وH1 والمحتوى الرئيسي. بعد T0.4 يتقلص هذا الجدول إلى الصفحات الرابحة فعلاً. الصفحات المتوقع أن تبقى محمية (تقدير يحتاج تأكيد GSC):

| الصفحة | السبب المتوقع |
| --- | --- |
| / | الكلمة الأهم «شركة مكيفات بجدة» |
| /ac-cleaning-jeddah/ | محور التنظيف، أطول محتوى |
| /ac-maintenance-in-jeddah/ | محور الصيانة |
| /ac-removal-installation-jeddah/ | محور الفك والتركيب |
| /freon-charging-jeddah/ | محور الفريون، 27 رابطاً وارداً |
| /ac-cleaning-prices-jeddah/ | نية سعرية عالية |
| /duct-ac-cleaning-maintenance-jeddah/ | محور الدكت |

المسموح في الصفحات المحمية خلال المرحلة 1: إصلاحات الفوتر والـ JSON-LD والـ JavaScript والقياس فقط.

### 7-ب. صفحات تحتاج تطويراً

/about/، /blog/criteria-ac-removal-installation-jeddah/، صفحات /areas/ الأربع، المقالات الثلاث شبه اليتيمة، /window-ac-installation-jeddah/، /duct-installation-jeddah/، /faq/، /contact/، /areas/.

### 7-ج. صفحات تحتاج إنشاء

/projects/، /warranty/، /central-ac-maintenance-jeddah/، /ac-maintenance-prices-jeddah/، /ac-installation-prices-jeddah/، /commercial-ac-maintenance-jeddah/، /cassette-concealed-ac-jeddah/، /privacy-policy/.

---

## 8. اختبارات ما قبل النشر وبعده

### قبل كل نشر (محلياً)

- [ ] `git diff` يطابق نطاق المهمة فقط (لا ملفات أخرى).
- [ ] Title وH1 وCanonical لكل صفحة معدلة مطابقة للـ baseline (إلا إذا كانت المهمة تقصد تغييرها).
- [ ] كل JSON-LD صالح (سكربت تحليل JSON).
- [ ] سكربت الروابط: 0 روابط مكسورة.
- [ ] Console بلا أخطاء JavaScript في الصفحات المعدلة.
- [ ] فحص بصري على عرض جوال 375px وكمبيوتر.
- [ ] أزرار الاتصال والواتساب تعمل.
- [ ] `npm run build:css` إذا تغيرت أصناف Tailwind.

### بعد كل نشر (على الموقع الحي)

- [ ] الصفحة تعيد 200 وCanonical صحيح (curl).
- [ ] Rich Results Test للصفحات التي تغير فيها Schema.
- [ ] GSC → URL Inspection → طلب فهرسة للصفحات المعدلة.
- [ ] تسجيل التاريخ في سجل التغييرات (القسم 11).
- [ ] مراجعة بعد 7 و28 يوماً: النقرات، مرات الظهور، متوسط الترتيب للصفحة.

---

## 9. المعلومات المطلوبة منك

### 9-أ. بيانات وملفات

1. **Google Search Console** (آخر 16 شهراً، تصدير CSV/Excel):
   - Performance → Queries (الاستعلامات).
   - Performance → Pages (الصفحات).
   - Performance مع فلتر لكل صفحة من الصفحات السبع في 7-أ → Queries.
   - Pages (Indexing) → قائمة الصفحات غير المفهرسة وأسبابها.
   - لقطة شاشة لـ Manual actions وSecurity issues.
   - Core Web Vitals (Mobile).
2. **PageSpeed Insights** (Mobile) للصفحات الخمس في T0.6 — أو موافقتك على أن أقيسها أنا عبر PageSpeed API العام (يُرسل فقط رابط الموقع العام).
3. **Google Business Profile**: الاسم المسجل حرفياً، العنوان أو منطقة الخدمة، الساعات، الفئات، عدد المراجعات ومتوسطها، رابط الملف.
4. **GA4**: معرّف القياس (G-XXXXXXX) أو موافقتك على إنشاء حساب جديد (تنشئه أنت).
5. **طريقة النشر**: كيف تُرفع الملفات للاستضافة (FTP، cPanel، GitHub Actions)؟ وهل الموقع على www أم بدونها؟

### 9-ب. قرارات وتأكيدات الإدارة

| # | السؤال | يؤثر على |
| --- | --- | --- |
| 1 | هل يوجد مقر يستقبل العملاء في طريق الملك فهد بحي الصفا، أم الشركة Service Area فقط؟ | T1.9, T1.10 |
| 2 | هل info@mastercoolhvac.com بريد فعال؟ | T1.1 |
| 3 | النموذج: واتساب (أ) أم خدمة نماذج (ب)؟ | T1.2 |
| 4 | هل أرقام التقييم (4.9 / 184 / 1,480 / 580) والمراجعات الثلاث حقيقية وموثقة؟ | T1.3, T1.4 |
| 5 | سنة التأسيس الفعلية (15 أم 12 عاماً)؟ | T2.3, T2.10 |
| 6 | مدد الضمان الحقيقية لكل خدمة | T2.10, T3.2 |
| 7 | مدة الوصول الحقيقية (30 أم 60 دقيقة)؟ وهل الخدمة 24/7 فعلاً؟ | T1.11, T2.10 |
| 8 | قائمة الأسعار الحالية المعتمدة + هل الخصومات (30%، 35%، 40%) قائمة؟ | T2.10, T3.4, T3.5 |
| 9 | اسم مواد التعقيم «المعتمدة من وزارة الصحة» وتسجيلها | T2.10 |
| 10 | المعدات المذكورة (فرش روبوت للدكت، ميزان ليزر، كاميرات فحص): موجودة فعلاً؟ | T2.10 |
| 11 | هل ما زالت الشركة تشحن R22؟ | T4.2 |
| 12 | روابط حسابات Facebook / Instagram / X الحقيقية | T1.12 |
| 13 | الخدمات التي تقدمها فعلاً: مركزي، كاسيت، مخفي، عقود شركات؟ | T3.3–T3.7 |
| 14 | صور حقيقية: أعمال، فريق، سيارات، قبل/بعد (مع اسم الحي والخدمة لكل صورة) | T2.5, T3.1, T2.17 |
| 15 | السجل التجاري / الرقم الضريبي (إن رغبت بنشره) | T2.3 |

---

## 10. المخاطر المحتملة

| الخطر | الاحتمال | الأثر | التخفيف |
| --- | --- | --- | --- |
| تعديل نص صفحة رابحة يخفض ترتيبها | متوسط | عالٍ | لا مس للمحتوى قبل GSC، صفحة واحدة أسبوعياً، قاعدة التراجع T7.2 |
| حذف AggregateRating يُفقد نجوماً ظاهرة في النتائج | منخفض (Google لا يعرض نجوم self-serving لـ LocalBusiness عادة) | منخفض | تحقق من ظهور النجوم حالياً عبر بحث site: قبل الحذف |
| تغيير عنوان Schema لا يطابق GBP | متوسط | متوسط | لا تنفيذ T1.9 قبل بيانات GBP |
| إضافة GA4 تبطئ الصفحة قليلاً | منخفض | منخفض | تحميل async + قياس PSI قبل/بعد |
| تعديل script.js يكسر وظيفة أخرى | منخفض | متوسط | null-check فقط، اختبار الصفحات الـ 9 |
| رفع ملف الخطة مع الموقع يجعله عاماً على /MASTERCOOL-SEO-IMPLEMENTATION-PLAN.md | متوسط (إذا يُرفع المجلد كاملاً) | منخفض-متوسط | استثناؤه من الرفع، أو إضافة `.md` إلى FilesMatch في .htaccess (مهمة مستقلة بموافقتك) |
| النشر من نسخة محلية مختلفة عن الحية | غير معروف | عالٍ | T0.1 يشمل نسخة من الاستضافة + مقارنة قبل أول نشر |
| الموسمية (الصيف) تشوه مقارنة قبل/بعد | عالٍ | متوسط | مقارنة سنة بسنة في GSC، لا الشهر بالشهر فقط |

---

## 11. سجل التغييرات

| التاريخ | المهمة | الملفات | commit | ملاحظات المراقبة (7 / 28 يوماً) |
| --- | --- | --- | --- | --- |
| — | — | — | — | — |

---

## 12. أول مهمة جاهزة للتنفيذ (بانتظار موافقتك)

**T0.1 + T1.1** (يمكن تنفيذهما في جلسة واحدة):

1. إنشاء git tag `seo-baseline-2026-11` على الـ commit الحالي، وأرشيف zip خارج مجلد المشروع.
2. استبدال `info@smartcool.com` بـ `info@mastercoolhvac.com` في 4 ملفات (8 أسطر: رابط mailto + النص الظاهر). لا تمس Title أو H1 أو المحتوى.
3. الاختبار: `grep smartcool` = 0، والتحقق من أن الـ diff يحتوي 8 أسطر فقط.
4. Rollback: `git revert <commit>`.

الشرط الوحيد: تأكيدك أن info@mastercoolhvac.com بريد يعمل.
