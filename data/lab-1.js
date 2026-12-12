/* Lab 1 — إنشاء مشروع C++ في Visual Studio 2022
   المصدر: ملفات المختبر المرفقة. المخرجات محققة محليًا بـ g++ ثم على المحرّر. */
window.LABS = window.LABS || [];
window.LABS.push({
  "id": 1,
  "title": "إنشاء مشروع C++ في Visual Studio 2022",
  "en": "Create C++ Project Using Visual Studio 2022",
  "goal": `تعرف تنشئ مشروع C++ من الصفر في Visual Studio 2022، وتفهم أجزاء أول برنامج سطر سطر، وتشغّله وتقرأ أخطاء الترجمة.`,
  "explain": [
    {
      "h": "خطوات إنشاء المشروع",
      "html": `<ol><li>افتح <b>Visual Studio 2022</b> واختر <b>Create a new project</b>.</li><li>ابحث عن <b>Empty Project</b> واختر قالب C++ (الأيقونة مكتوب عليها C++).</li><li>سمِّ المشروع اسمًا واضحًا بدون مسافات، مثل <code class='inl'>Lab1</code>، واختر مكان الحفظ ثم <b>Create</b>.</li><li>من نافذة <b>Solution Explorer</b> على اليمين: كبسة يمين على مجلد <b>Source Files</b> ← <b>Add</b> ← <b>New Item</b>.</li><li>اختر <b>C++ File (.cpp)</b> وسمِّه <code class='inl'>main.cpp</code> ثم <b>Add</b>.</li><li>اكتب الكود، ثم شغّل بـ <b>Ctrl + F5</b> (تشغيل بدون تنقيح، والنافذة بتضل مفتوحة) أو زر السهم الأخضر.</li></ol><div class='note'><b>انتبه:</b> إذا اخترت قالب Console App بدل Empty Project، رح يولّد ملفات جاهزة زيادة. بالمختبر المطلوب عادة Empty Project حتى تكتب كل شي بنفسك.</div>`
    },
    {
      "h": "تشريح أول برنامج",
      "html": `كل برنامج C++ بهذا المختبر رح يبدأ بنفس الهيكل تقريبًا. افهم كل سطر، لأنه رح يتكرر معك طول الفصل:`,
      "code": `#include <iostream>
using namespace std;

int main()
{
    cout << "Hello World" << endl;
    return 0;
}`,
      "stdin": "",
      "out": "Hello World"
    },
    {
      "h": "أخطاء شائعة وكيف تقرأها",
      "html": `<ul><li>نسيان <code class='inl'>;</code> بنهاية جملة: المترجم بيشتكي غالبًا على السطر اللي بعده، فدور على الخطأ قبل السطر المذكور.</li><li>نسيان قوس إغلاق <code class='inl'>}</code>: كل قوس فتح لازم يقابله إغلاق.</li><li>كتابة <code class='inl'>Cout</code> بحرف كبير: C++ حساسة لحالة الأحرف، <code class='inl'>cout</code> غير <code class='inl'>Cout</code>.</li><li>نسيان علامات التنصيص حول النص: النص بين <code class='inl'>" "</code> دائمًا.</li></ul><div class='tip'><b>نصيحة عملية:</b> إذا طلعلك أخطاء كثيرة، صلّح أول خطأ بس وشغّل من جديد؛ أغلب الأخطاء الباقية بتكون نتيجة للأول.</div>`
    },
    {
      "h": "الترجمة والتشغيل من قوائم Visual Studio",
      "html": `<p>ملف اللاب يفرّق بين خطوتين: الترجمة (Compile) والتشغيل (Run). تعرّف عليهما من القائمة:</p>
<div class='tblwrap'><table><tr><th>الخطوة</th><th>من القائمة</th><th>الاختصار</th><th>شو بيصير</th></tr>
<tr><td>ترجمة فقط</td><td>Build ← Compile</td><td><span class='mono'>Ctrl + F7</span></td><td>بيترجم الملف الحالي ويعرض الأخطاء بدون تشغيل.</td></tr>
<tr><td>تشغيل بدون تنقيح</td><td>Debug ← Start Without Debugging</td><td><span class='mono'>Ctrl + F5</span></td><td>بيترجم ويشغّل، ونافذة النتيجة بتضل مفتوحة حتى تضغط زر.</td></tr>
<tr><td>تشغيل مع التنقيح</td><td>Debug ← Start Debugging</td><td><span class='mono'>F5</span></td><td>بيشغّل مع أدوات التنقيح، والنافذة بتسكّر فورًا عند النهاية.</td></tr></table></div>
<div class='tip'><b>للمختبر:</b> استخدم <span class='mono'>Ctrl + F5</span> حتى تشوف النتيجة. وإذا المترجم وقف على خطأ، صلّح أول خطأ فقط وأعد الترجمة.</div>`
    }
  ],
  "deeper": [
    {
      "h": "شو بصير ورا الكواليس؟",
      "html": `<ul><li><code class='inl'>#include &lt;iostream&gt;</code>: بيجيب مكتبة الإدخال والإخراج، وبدونها ما في <code class='inl'>cout</code> ولا <code class='inl'>cin</code>. السطر بيبدأ بـ <code class='inl'>#</code> لأنه أمر للمترجم قبل الترجمة الفعلية (Preprocessor).</li><li><code class='inl'>using namespace std;</code>: بيخليك تكتب <code class='inl'>cout</code> بدل <code class='inl'>std::cout</code> كل مرة.</li><li><code class='inl'>int main()</code>: نقطة بداية التنفيذ. أي كود برا <code class='inl'>main</code> ما بيتنفذ لحاله.</li><li>الأقواس <code class='inl'>{ }</code> بتحدد جسم الدالة، وكل جملة بتنتهي بفاصلة منقوطة <code class='inl'>;</code>.</li><li><code class='inl'>cout &lt;&lt;</code> للطباعة على الشاشة، و<code class='inl'>endl</code> بينزّل سطر جديد.</li><li><code class='inl'>return 0;</code> معناها البرنامج خلّص بنجاح.</li></ul>`
    }
  ],
  "examples": [
    {
      "t": "طباعة أكثر من سطر",
      "b": `كل <code class='inl'>cout</code> جديدة بتكمل من وين وقفت اللي قبلها، و<code class='inl'>endl</code> هو اللي بينزّل سطر.`,
      "code": `#include <iostream>
using namespace std;
int main()
{
    cout << "Computer Lab 2" << endl;
    cout << "Al al-Bayt University" << endl;
    cout << "C++" << " " << "Programming" << endl;
    return 0;
}`,
      "stdin": "",
      "out": `Computer Lab 2
Al al-Bayt University
C++ Programming`
    },
    {
      "t": "التعليقات Comments",
      "b": `التعليق شرح للبشر، المترجم بيتجاهله. سطر واحد بـ <code class='inl'>//</code>، وأكثر من سطر بين <code class='inl'>/* */</code>.`,
      "code": `#include <iostream>
using namespace std;
int main()
{
    // This line prints my name
    cout << "Omar" << endl;
    /* cout << "This will not print" << endl; */
    return 0;
}`,
      "stdin": "",
      "out": "Omar"
    },
    {
      "t": "رموز خاصة داخل النص",
      "b": `<code class='inl'>\\n</code> سطر جديد، و<code class='inl'>\\t</code> مسافة تاب، و<code class='inl'>\\\\</code> لطباعة شرطة مائلة نفسها.`,
      "code": `#include <iostream>
using namespace std;
int main()
{
    cout << "Name:\\tOmar\\n";
    cout << "Course:\\tLab 2\\n";
    return 0;
}`,
      "stdin": "",
      "out": `Name:	Omar
Course:	Lab 2`
    }
  ],
  "exercises": [
    {
      "q": `اكتب برنامجًا يطبع اسمك في سطر، واسم الجامعة في سطر ثانٍ، ورقم اللاب في سطر ثالث.`,
      "hint": "ثلاث جمل cout وكل وحدة تنتهي بـ endl.",
      "sol": `#include <iostream>
using namespace std;
int main()
{
    cout << "Omar" << endl;
    cout << "Al al-Bayt University" << endl;
    cout << "Lab 1" << endl;
    return 0;
}`,
      "stdin": "",
      "out": `Omar
Al al-Bayt University
Lab 1`
    },
    {
      "q": `اطبع الشكل التالي باستخدام cout واحدة فقط و \\n:
* 
** 
***`,
      "hint": "نص واحد فيه \\n بين النجوم.",
      "sol": `#include <iostream>
using namespace std;
int main()
{
    cout << "*\\n**\\n***" << endl;
    return 0;
}`,
      "stdin": "",
      "out": `*
**
***`
    },
    {
      "q": `في الكود التالي خطأ واحد يمنع الترجمة، حدده وصلّحه: cout << "Hi" << endl (بدون فاصلة منقوطة) — اكتب البرنامج كاملًا صحيحًا.`,
      "hint": "كل جملة لازم تنتهي بـ ;",
      "sol": `#include <iostream>
using namespace std;
int main()
{
    cout << "Hi" << endl;
    return 0;
}`,
      "stdin": "",
      "out": "Hi"
    }
  ],
  "quiz": [
    {
      "type": "mcq",
      "q": "ما وظيفة السطر #include <iostream>؟",
      "opts": [
        "طباعة نص على الشاشة",
        "إحضار مكتبة الإدخال والإخراج لاستخدام cout و cin",
        "إنهاء البرنامج",
        "تعريف متغير"
      ],
      "a": 1,
      "why": "بدون iostream المترجم ما بيعرف cout و cin."
    },
    {
      "type": "mcq",
      "q": "من وين بيبدأ تنفيذ أي برنامج C++؟",
      "opts": [
        "من أول سطر بالملف",
        "من دالة main",
        "من using namespace",
        "من return 0"
      ],
      "a": 1,
      "why": "دالة main هي نقطة البداية دائمًا."
    },
    {
      "type": "mcq",
      "q": "أي سطر صحيح لطباعة كلمة Hello؟",
      "opts": [
        "<code>cout >> \"Hello\";</code>",
        "<code>cout << \"Hello\" << endl;</code>",
        "<code>echo \"Hello\";</code>",
        "<code>Cout << Hello;</code>"
      ],
      "a": 1,
      "why": "الطباعة بـ << والنص بين علامات تنصيص و cout بحروف صغيرة."
    },
    {
      "type": "mcq",
      "q": "شو بيعمل endl؟",
      "opts": [
        "ينهي البرنامج",
        "يمسح الشاشة",
        "ينزّل سطرًا جديدًا بعد الطباعة",
        "يقرأ قيمة من المستخدم"
      ],
      "a": 2,
      "why": "endl = end line، بينقل المؤشر لسطر جديد."
    },
    {
      "type": "mcq",
      "q": `أي اختصار بيشغّل البرنامج في Visual Studio وبيخلي نافذة النتيجة مفتوحة؟`,
      "opts": [
        "Ctrl + S",
        "Ctrl + F5",
        "Alt + F4",
        "Ctrl + Z"
      ],
      "a": 1,
      "why": "Ctrl+F5 تشغيل بدون تنقيح وبيوقف النافذة حتى تشوف النتيجة."
    },
    {
      "type": "fill",
      "q": "أكمل الأمر الذي يضمّن مكتبة الإدخال والإخراج:",
      "code": "#include <____>",
      "answers": [
        "iostream",
        "<iostream>"
      ],
      "why": "المكتبة اسمها iostream، وتُكتب بين علامتي < > في سطر include."
    },
    {
      "type": "predict",
      "q": "شو بيطبع هذا المقطع؟",
      "code": `cout << "Hi" << endl;
cout << "There";`,
      "opts": [
        "Hi There في سطر واحد",
        "Hi في سطر وThere في السطر التالي",
        "HiThere",
        "خطأ ترجمة"
      ],
      "a": 1,
      "why": `endl بينزّل سطرًا جديدًا، فكلمة There بتبدأ بالسطر التالي بدون مسافة زيادة.`
    },
    {
      "type": "fix",
      "q": "هذا البرنامج لا يترجم. أي سطر يصحّح الخطأ؟",
      "code": `int main()
{
    cout << "Hi" << endl
    return 0;
}`,
      "opts": [
        "إضافة فاصلة منقوطة بعد endl",
        "حذف return 0;",
        "تغيير cout إلى Cin",
        "إضافة using namespace std; داخل main"
      ],
      "a": 0,
      "why": "كل جملة في C++ لازم تنتهي بفاصلة منقوطة، وسطر cout ناقصه ;."
    }
  ],
  "source": "Create a C++ Project Using Visual Studio 2022 — Lab 1"
});
