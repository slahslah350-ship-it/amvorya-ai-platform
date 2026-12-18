# AMVORYA — توثيق Backend API

> المصدر: `desktop/amvorya_desktop.py` (Python stdlib فقط، بلا تبعيات).
> الأمثلة العددية أدناه فعليّة من الكود وملف `app/catalog-data.js` الحالي وقت كتابة هذا التوثيق (2026-12-19)؛ تتغيّر الأعداد إذا أُعيد توليد الكتالوج.

## نظرة عامة

| البند | القيمة |
|---|---|
| العنوان الأساسي | `http://127.0.0.1:8791` (محلي فقط، لا يُربط على الشبكة) |
| التشغيل | `python3 desktop/amvorya_desktop.py` (يفتح المتصفح تلقائياً بعد 0.6 ثانية) |
| الطرق | `GET` فقط؛ لا توجد أي عملية كتابة/حذف/دفع |
| المصادقة | لا توجد (خادم محلي للقراءة) |
| نوع الرد | `application/json; charset=utf-8` |
| مصدر البيانات | `app/catalog-data.js` — يُحمَّل **مرة واحدة عند الإقلاع**؛ أي تعديل يحتاج إعادة تشغيل |
| عند فشل تحميل الكتالوج | قوائم فارغة (`skills/models/tools/comparisons = []`) ولا ينهار الخادم |
| مسارات غير معروفة | تُمرَّر لخادم الملفات الثابتة (`SimpleHTTPRequestHandler` على مجلد `app/`)، فيرجع الملف إن وُجد أو `404` |

ملاحظات عامة على الباراميترات: عند تكرار الباراميتر (`?q=a&q=b`) تُؤخذ القيمة الأولى فقط. الباراميترات غير المذكورة لكل endpoint تُتجاهل.

---

## 1) `GET /api/health` — فحص الحالة والأعداد

**الباراميترات:** لا شيء.

```bash
curl http://127.0.0.1:8791/api/health
```

رد فعلي:

```json
{"ok": true, "skills": 295, "models": 25, "tools": 36, "free_models": 11}
```

- `free_models`: عدد النماذج التي يحتوي حقل `access` فيها على كلمة `free` (بلا حساسية لحالة الأحرف).

---

## 2) `GET /api/skills` — قائمة المهارات

**الباراميترات:**

| الاسم | النوع | الافتراضي | الوصف |
|---|---|---|---|
| `q` | نص | `""` (الكل) | بحث جزئي (substring) بلا حساسية لحالة الأحرف في `name + " " + desc` فقط — لا يشمل `cat` ولا `src` |

```bash
curl "http://127.0.0.1:8791/api/skills?q=a11y"
```

رد مختصر فعلي (`count=1` لهذا الاستعلام؛ بدون `q` يكون `count=295`):

```json
{
  "count": 1,
  "skills": [
    {"name": "a11y-debugging",
     "desc": "Uses Chrome DevTools MCP for accessibility (a11y) debugging and auditing based on web.dev guidelines. Use when testing semantic HTML, ARIA labels, focus states, keyboard navigation, tap targets, and color contrast.",
     "src": "Muse",
     "cat": "برمجة وهندسة"}
  ]
}
```

حقول كل مهارة: `name`, `desc`, `src`, `cat`.

---

## 3) `GET /api/models` — قائمة النماذج

**الباراميترات:**

| الاسم | النوع | الافتراضي | الوصف |
|---|---|---|---|
| `free` | نص | — | القيمة `1` فقط تفعّل الفلترة (نماذج `access` يحتوي `free`)؛ أي قيمة أخرى تُتجاهل وترجع القائمة كاملة |

```bash
curl "http://127.0.0.1:8791/api/models?free=1"
```

رد مختصر فعلي (`count=11` مع `free=1`؛ بدونها `count=25`):

```json
{
  "count": 11,
  "models": [
    {"name": "Muse Spark", "provider": "Meta", "access": "free",
     "status": "يعمل — النموذج الأساسي في Muse",
     "notes_ar": "الوكيل الرئيسي نبراس؛ لا يُستدعى من OpenCode بلا مفتاح مدفوع منفصل"}
  ]
}
```

حقول كل نموذج: `name`, `provider`, `access`, `status`, `notes_ar`.

---

## 4) `GET /api/tools` — قائمة الأدوات

**الباراميترات:** لا شيء (أي باراميتر إضافي يُتجاهل).

```bash
curl http://127.0.0.1:8791/api/tools
```

رد مختصر فعلي (`count=36`):

```json
{
  "count": 36,
  "tools": [
    {"name": "Muse (نبراس)", "category": "وكيل رئيسي", "status": "يعمل",
     "notes_ar": "236 مهارة مخصصة؛ وكلاء فرعيون متوازون وذاكرة ومتصفح"}
  ]
}
```

حقول كل أداة: `name`, `category`, `status`, `notes_ar`.

---

## 5) `GET /api/comparisons` — جداول المقارنات

**الباراميترات:** لا شيء.

```bash
curl http://127.0.0.1:8791/api/comparisons
```

رد مختصر فعلي (`count=6`؛ أول جدول فيه 4 صفوف):

```json
{
  "count": 6,
  "comparisons": [
    {"title_ar": "AMVORYA الجديد مقابل v3.0 مقابل Core 0.23.53 مقابل AMVORAX",
     "verdict_ar": "الجديد وحده المنشور بأمان؛ v3.0 هيكل مستقبلي مشروط بإصلاح المصادقة؛ …",
     "columns": ["النسخة", "التقنية", "المثبت فعلياً", "الأمان", "الحكم"],
     "rows": [["AMVORYA الجديد (منشور)", "موقع ثابت عربي RTL + PWA + سطح مكتب Python", "…", "…", "…"]]}
  ]
}
```

حقول كل مقارنة: `columns` (عناوين الأعمدة)، `rows` (مصفوفة صفوف، كل صف مصفوفة نصوص)، `title_ar`، `verdict_ar`.

---

## 6) `GET /api/agent/<id>` — وكيل واحد من سجل المليون

الوكيل **افتراضي محسوب** لا مخزَّن: الرقم يُفكّك إلى 25 مجالاً × 40 مهارة × 20 لغة × 10 أساليب × 5 حقائب أدوات = 1,000,000.

**الباراميترات (في المسار):**

| الاسم | النوع | الوصف |
|---|---|---|
| `<id>` | عدد صحيح أو `AMV-<عدد>` | يُقبل `42` و`AMV-0000042` و`AMV-42` (تُحذف بادئة `AMV-` قبل التحويل). القيم خارج `1..1000000` تُقصّ إلى الحد الأقرب (0 وأقل ← 1، وأكثر من مليون ← 1000000) |

```bash
curl http://127.0.0.1:8791/api/agent/AMV-0000042
```

رد فعلي كامل:

```json
{"id": "AMV-0000042", "number": 42, "domain": 17, "skill": 2,
 "language": 1, "style": 1, "toolkit": 1}
```

الحدّان: `AMV-0000001` ← كل الحقول `1`؛ و`AMV-1000000` ← `domain=25, skill=40, language=20, style=10, toolkit=5`.

**خطأ:** معرّف غير رقمي يرجع `400`:

```bash
curl http://127.0.0.1:8791/api/agent/abc
# {"error": "bad agent id"}
```

---

## 7) `GET /api/team` — فريق 8 وكلاء لمهمة

اختيار **حتمي** (deterministic): بذرة = مجموع بايتات نص المهمة (أو `1` إن فارغة)، ومنها تُشتق أرقام 8 وكلاء. نفس المهمة تعطي دائماً نفس الفريق. لا تنفيذ فعلي للمهمة — خطة + بوابة موافقة فقط.

**الباراميترات:**

| الاسم | النوع | الافتراضي | الوصف |
|---|---|---|---|
| `task` | نص | `""` | وصف المهمة (يُفضَّل ترميزه URL-encoded عند وجود مسافات/عربية في curl) |

```bash
curl -G http://127.0.0.1:8791/api/team --data-urlencode "task=بحث"
```

رد فعلي مختصر (أول وكيلين من 8):

```json
{
  "task": "بحث",
  "team": [
    {"id": "AMV-0302281", "number": 302281, "domain": 6, "skill": 12, "language": 3, "style": 6, "toolkit": 2},
    {"id": "AMV-0488321", "number": 488321, "domain": 21, "skill": 13, "language": 9, "style": 5, "toolkit": 3}
  ],
  "plan": ["فهم المهمة", "بحث", "تحليل", "تنفيذ", "مراجعة", "بوابة موافقة المالك"],
  "approval_gate": true
}
```

`approval_gate` دائماً `true`: النشر/الإرسال/الحذف/الدفع لا يتم إلا بموافقة المالك.

---

## 8) `GET /api/swarm/status` — حالة السرب

**الباراميترات:** لا شيء.

يقرأ الملف `swarm/swarm_state.json` (نسبةً لمجلد `desktop/`) ويرجعه **كما هو** عند كل طلب (بلا تخزين مؤقت)، فتعكس النتيجة آخر دورة تنشيط.

```bash
curl http://127.0.0.1:8791/api/swarm/status
```

رد فعلي (لقطة 2026-12-19 00:28 — تتغيّر مع كل دورة):

```json
{
  "registry_total": 1000000,
  "cursor": 110000,
  "activated_this_cycle": 100000,
  "workers": 32,
  "tasks_done_total": 1110000,
  "proposals_this_cycle": 25000,
  "cycle_seconds": 7.07,
  "coverage_percent": 100.0,
  "updated": "2026-12-19T00:28:09"
}
```

**احتياطي:** إن غاب الملف أو تلف، يرجع `200` بهذا الشكل المختلف المفاتيح:

```json
{"activated": 1000000, "coverage": 100.0}
```

---

## ملخص سريع

| Endpoint | باراميترات | الرد |
|---|---|---|
| `GET /api/health` | — | `{ok, skills, models, tools, free_models}` |
| `GET /api/skills` | `q` (بحث في الاسم+الوصف) | `{count, skills[]}` |
| `GET /api/models` | `free=1` (فلترة المجاني) | `{count, models[]}` |
| `GET /api/tools` | — | `{count, tools[]}` |
| `GET /api/comparisons` | — | `{count, comparisons[]}` |
| `GET /api/agent/<id>` | رقم أو `AMV-<رقم>` | وكيل واحد، أو `400 {"error":"bad agent id"}` |
| `GET /api/team` | `task` | `{task, team[8], plan[6], approval_gate:true}` |
| `GET /api/swarm/status` | — | محتوى `swarm_state.json` أو الاحتياطي |
