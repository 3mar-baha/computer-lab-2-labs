/* Lab 3 — العمليات Operators
   المصدر: ملفات المختبر المرفقة. المخرجات محققة محليًا بـ g++ ثم على المحرّر. */
window.LABS = window.LABS || [];
window.LABS.push({
  "id": 3,
  "title": "العمليات Operators",
  "en": "Operators",
  "goal": `تتقن العمليات الحسابية والمقارنة والمنطقية، وأولوية التنفيذ، والفرق بين ++ قبل المتغير وبعده.`,
  "explain": [
    {
      "h": "العمليات الحسابية",
      "html": `<div class='tblwrap'><table><tr><th>العملية</th><th>المعنى</th><th>مثال</th><th>النتيجة</th></tr><tr><td><span class='mono'>+</span></td><td>جمع</td><td><span class='mono'>7 + 2</span></td><td>9</td></tr><tr><td><span class='mono'>-</span></td><td>طرح</td><td><span class='mono'>7 - 2</span></td><td>5</td></tr><tr><td><span class='mono'>*</span></td><td>ضرب</td><td><span class='mono'>7 * 2</span></td><td>14</td></tr><tr><td><span class='mono'>/</span></td><td>قسمة</td><td><span class='mono'>7 / 2</span></td><td>3 (صحيحة)</td></tr><tr><td><span class='mono'>%</span></td><td>باقي القسمة</td><td><span class='mono'>7 % 2</span></td><td>1</td></tr></table></div><p>عملية <code class='inl'>%</code> بتشتغل على الأعداد الصحيحة بس، وهي مفتاح مسائل كثيرة: فحص الزوجي والفردي (<code class='inl'>n % 2</code>)، واستخراج آخر رقم من عدد (<code class='inl'>n % 10</code>).</p>`
    },
    {
      "h": "أولوية العمليات Precedence",
      "html": `المترجم بينفذ بترتيب ثابت: الأقواس أولًا، ثم <code class='inl'>* / %</code> من اليسار لليمين، ثم <code class='inl'>+ -</code>. إذا شكيت، حط أقواس — الأقواس ما بتضر وبتوضح قصدك.`,
      "code": `#include <iostream>
using namespace std;
int main()
{
    cout << 2 + 3 * 4 << endl;      // 14 الضرب أول
    cout << (2 + 3) * 4 << endl;    // 20 الأقواس أول
    cout << 10 - 4 - 3 << endl;     // 3 من اليسار
    cout << 17 % 5 << endl;         // 2 الباقي
    return 0;
}`,
      "stdin": "",
      "out": `14
20
3
2`
    },
    {
      "h": "عمليات الإسناد المركبة والزيادة والنقصان",
      "html": `<ul><li><code class='inl'>x += 5;</code> اختصار <code class='inl'>x = x + 5;</code>، ونفس الشي <code class='inl'>-= *= /= %=</code>.</li><li><code class='inl'>x++</code> بتزيد x بواحد بعد استخدام قيمتها الحالية.</li><li><code class='inl'>++x</code> بتزيد x بواحد قبل استخدامها.</li></ul>`,
      "code": `#include <iostream>
using namespace std;
int main()
{
    int x = 5;
    cout << x++ << endl;  // يطبع 5 ثم تصبح 6
    cout << x << endl;    // 6
    cout << ++x << endl;  // تصبح 7 ثم يطبع 7
    x += 10;
    cout << x << endl;    // 17
    return 0;
}`,
      "stdin": "",
      "out": `5
6
7
17`
    },
    {
      "h": "عمليات المقارنة والمنطق",
      "html": `<div class='tblwrap'><table><tr><th>العملية</th><th>المعنى</th><th>مثال</th></tr><tr><td><span class='mono'>==</span></td><td>يساوي</td><td><span class='mono'>x == 5</span></td></tr><tr><td><span class='mono'>!=</span></td><td>لا يساوي</td><td><span class='mono'>x != 5</span></td></tr><tr><td><span class='mono'>&gt; &lt; &gt;= &lt;=</span></td><td>أكبر / أصغر / أكبر أو يساوي / أصغر أو يساوي</td><td><span class='mono'>mark &gt;= 50</span></td></tr><tr><td><span class='mono'>&amp;&amp;</span></td><td>AND: الشرطان معًا</td><td><span class='mono'>x &gt; 0 &amp;&amp; x &lt; 10</span></td></tr><tr><td><span class='mono'>||</span></td><td>OR: واحد على الأقل</td><td><span class='mono'>day == 6 || day == 7</span></td></tr><tr><td><span class='mono'>!</span></td><td>NOT: عكس الشرط</td><td><span class='mono'>!(x &gt; 5)</span></td></tr></table></div><div class='note'><b>أخطر غلطة:</b> <code class='inl'>=</code> إسناد (بيغيّر قيمة المتغير) و<code class='inl'>==</code> مقارنة. كتابة <code class='inl'>if (x = 5)</code> ما بتقارن، بتسند 5 وبتعتبر الشرط صحيحًا دائمًا تقريبًا.</div>`
    },
    {
      "h": "عملية الإسناد (=)",
      "html": `<p>الإسناد بيأخذ شكل <code class='inl'>variable = expression;</code>: التعبير على اليمين بينحسب، وبعدين قيمته بتنخزن بالمتغير على اليسار. لاحظ أن الأسهم بتتجه من اليمين لليسار.</p>
<ul><li><code class='inl'>int a = 10;</code> تعريف مع إسناد أولي.</li>
<li><code class='inl'>int x, y; x = y = 5;</code> الإسناد بيتنفذ من اليمين: y = 5 أولًا ثم x = y.</li>
<li>ما تخلط بين <code class='inl'>=</code> (إسناد) و<code class='inl'>==</code> (مقارنة).</li></ul>`,
      "code": `#include <iostream>
using namespace std;
int main()
{
    int a = 10;
    double distance = 3.35;
    int x, y;
    x = y = 5;

    cout << "a = " << a << endl;
    cout << "distance = " << distance << endl;
    cout << "x = " << x << ", y = " << y << endl;
    return 0;
}`,
      "out": `a = 10
distance = 3.35
x = 5, y = 5`
    }
  ],
  "deeper": [
    {
      "h": "التقييم المختصر Short-Circuit",
      "html": `بـ <code class='inl'>&amp;&amp;</code> إذا الشرط الأول غلط، الثاني ما بينفحص أصلًا لأن النتيجة محسومة. وبـ <code class='inl'>||</code> إذا الأول صح، الثاني ما بينفحص. هذا بيحميك من القسمة على صفر: <code class='inl'>if (b != 0 &amp;&amp; a / b &gt; 2)</code> آمنة لأن القسمة ما بتصير إلا إذا b مش صفر.`
    }
  ],
  "examples": [
    {
      "t": "زوجي أم فردي؟",
      "b": "باقي القسمة على 2: إذا صفر فالعدد زوجي.",
      "code": `#include <iostream>
using namespace std;
int main()
{
    int n;
    cout << "Enter a number: ";
    cin >> n;
    cout << "Remainder = " << n % 2 << endl;
    cout << "Last digit = " << n % 10 << endl;
    cout << "Without last digit = " << n / 10 << endl;
    return 0;
}`,
      "stdin": "347",
      "out": `Enter a number: Remainder = 1
Last digit = 7
Without last digit = 34`
    },
    {
      "t": "حساب معدل ثلاث علامات",
      "b": `انتبه: المجموع عدد صحيح، فاقسم على <code class='inl'>3.0</code> حتى تطلع النتيجة عشرية.`,
      "code": `#include <iostream>
using namespace std;
int main()
{
    int a = 80, b = 90, c = 85;
    double avg = (a + b + c) / 3.0;
    cout << "Average = " << avg << endl;
    return 0;
}`,
      "stdin": "",
      "out": "Average = 85"
    },
    {
      "t": "عمليات منطقية على علامة",
      "b": "النتيجة المنطقية بتنطبع 1 للصح و0 للغلط.",
      "code": `#include <iostream>
using namespace std;
int main()
{
    int mark = 72;
    cout << (mark >= 50) << endl;                 // 1 ناجح
    cout << (mark >= 50 && mark < 80) << endl;    // 1
    cout << (mark > 90 || mark < 50) << endl;     // 0
    return 0;
}`,
      "stdin": "",
      "out": `1
1
0`
    },
    {
      "t": "عمليات الملف على عددين (قبل وبعد الزيادة)",
      "b": `هذا مثال الملف الأول: يقرأ عددين ويطبع كل العمليات، ثم يجرّب x++ و++x و--x وx-- بالترتيب. راقب قيمة x بعد كل سطر.`,
      "code": `#include <iostream>
using namespace std;
int main()
{
    int x, y;
    cout << "Enter Two Integers:";
    cin >> x >> y;
    cout << "The Intergers are:" << x << " and " << y << endl;
    cout << "The sum is= " << (x + y) << endl;
    cout << "The difference is= " << (x - y) << endl;
    cout << "The product is= " << (x * y) << endl;
    cout << "The division is=" << (x / y) << endl;
    cout << "The modulus is=" << (x % y) << endl;
    cout << "The equation is=" << ((x + y) / 3) << endl;
    cout << "x++=" << x++ << endl;
    cout << "++x=" << ++x << endl;
    cout << "--x=" << --x << endl;
    cout << "x--=" << x-- << endl;
    cout << "x=" << x << endl;
    return 0;
}`,
      "stdin": "7 5",
      "out": `Enter Two Integers:The Intergers are:7 and 5
The sum is= 12
The difference is= 2
The product is= 35
The division is=1
The modulus is=2
The equation is=4
x++=7
++x=9
--x=8
x--=8
x=7`
    }
  ],
  "exercises": [
    {
      "q": "اقرأ عددًا من ثلاث خانات واطبع مجموع أرقامه. مثال: 347 ← 14.",
      "hint": "الآحاد n%10، العشرات (n/10)%10، المئات n/100.",
      "sol": `#include <iostream>
using namespace std;
int main()
{
    int n;
    cout << "Enter 3-digit number: ";
    cin >> n;
    int sum = (n % 10) + ((n / 10) % 10) + (n / 100);
    cout << "Sum of digits = " << sum << endl;
    return 0;
}`,
      "stdin": "347",
      "out": "Enter 3-digit number: Sum of digits = 14"
    },
    {
      "q": `اقرأ سعر منتج وكمية، واطبع المجموع بعد خصم 10% إذا كان المجموع قبل الخصم أكبر من 100 — بدون if، باستخدام العمليات بس؟ جرّب أولًا بـ if بسيطة، والحل هنا بالشرط الثلاثي.`,
      "hint": "الشرط الثلاثي: (شرط) ? قيمة_إذا_صح : قيمة_إذا_غلط.",
      "sol": `#include <iostream>
using namespace std;
int main()
{
    double price;
    int qty;
    cout << "Price and quantity: ";
    cin >> price >> qty;
    double total = price * qty;
    total = (total > 100) ? total * 0.9 : total;
    cout << "Total = " << total << endl;
    return 0;
}`,
      "stdin": "30 4",
      "out": "Price and quantity: Total = 108"
    },
    {
      "q": `تتبع النتيجة بذهنك ثم شغّل: int x = 10; cout << x-- << " " << --x << " " << x; شو بينطبع؟`,
      "hint": "x-- بيطبع قبل النقصان، --x بينقص قبل الطباعة.",
      "sol": `#include <iostream>
using namespace std;
int main()
{
    int x = 10;
    cout << x-- << " " << --x << " " << x << endl;
    return 0;
}`,
      "stdin": "",
      "out": "10 8 8"
    }
  ],
  "quiz": [
    {
      "type": "mcq",
      "q": "شو قيمة 20 % 6؟",
      "opts": [
        "3",
        "2",
        "3.33",
        "0"
      ],
      "a": 1,
      "why": "20 ÷ 6 = 3 والباقي 2."
    },
    {
      "type": "mcq",
      "q": "شو قيمة التعبير 4 + 6 / 2 * 3؟",
      "opts": [
        "15",
        "13",
        "10",
        "9"
      ],
      "a": 1,
      "why": "القسمة والضرب أولًا من اليسار: 6/2=3 ثم 3*3=9 ثم 4+9=13."
    },
    {
      "type": "mcq",
      "q": "إذا x = 5، شو بيطبع cout << ++x; وبعدها x كم؟",
      "opts": [
        "يطبع 5 و x تصبح 6",
        "يطبع 6 و x تصبح 6",
        "يطبع 5 و x تبقى 5",
        "يطبع 6 و x تبقى 5"
      ],
      "a": 1,
      "why": "++ قبل المتغير: الزيادة أولًا ثم الاستخدام."
    },
    {
      "type": "mcq",
      "q": "أي تعبير معناه «x بين 1 و 10 شاملًا»؟",
      "opts": [
        "<code>1 &lt;= x &lt;= 10</code>",
        "<code>x &gt;= 1 &amp;&amp; x &lt;= 10</code>",
        "<code>x &gt;= 1 || x &lt;= 10</code>",
        "<code>x == 1..10</code>"
      ],
      "a": 1,
      "why": "لازم شرطين مربوطين بـ &&، والمقارنة المتسلسلة ما بتشتغل هيك بـ C++."
    },
    {
      "type": "mcq",
      "q": "شو الفرق بين = و ==؟",
      "opts": [
        "لا فرق",
        "= مقارنة و == إسناد",
        "= إسناد قيمة و == مقارنة مساواة",
        "== للجمع"
      ],
      "a": 2,
      "why": "= بتخزن قيمة بالمتغير، == بتسأل هل القيمتان متساويتان."
    },
    {
      "type": "predict",
      "q": "شو بيطبع؟",
      "code": `int x = 5;
cout << x++ << " " << ++x;`,
      "opts": [
        "5 7",
        "6 7",
        "5 6",
        "6 6"
      ],
      "a": 0,
      "why": "x++ بتطبع 5 وبعدها x بيصير 6، ثم ++x بتزيد أولًا فتصير 7 وتطبع 7."
    },
    {
      "type": "fill",
      "q": "اكتب العامل الذي يرجع باقي القسمة:",
      "code": "int r = 17 ____ 5;   // r = 2",
      "answers": [
        "%",
        "mod"
      ],
      "why": "العامل % بيرجع باقي القسمة الصحيحة، و17 % 5 = 2."
    },
    {
      "type": "fix",
      "q": `بدك متوسط عددين. هذا السطر بيحسب b/2 أولًا بسبب الأولوية. أي سطر يعطي المتوسط الصحيح؟`,
      "code": "double avg = a + b / 2.0;",
      "opts": [
        "double avg = (a + b) / 2.0;",
        "double avg = a + (b / 2);",
        "double avg = a / 2 + b / 2;",
        "double avg = a + b / 2;"
      ],
      "a": 0,
      "why": "القسمة أولوية أعلى من الجمع، فلازم أقواس حول a + b قبل القسمة."
    }
  ],
  "source": "Lab C++ — C++ Operators (Lab 3)"
});
