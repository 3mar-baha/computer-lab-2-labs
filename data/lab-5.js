/* Lab 5 — الحلقات Loops
   المصدر: ملفات المختبر المرفقة. المخرجات محققة محليًا بـ g++ ثم على المحرّر. */
window.LABS = window.LABS || [];
window.LABS.push({
  "id": 5,
  "title": "الحلقات Loops",
  "en": "Control Structure — Loops Statements",
  "goal": `تكتب حلقات for و while و do...while من ملف اللاب الخامس، وتعرف متى تستخدم كل واحدة، وتحسب مجموعات ومضاريب وعدادات بدون أخطاء.`,
  "explain": [
    {
      "h": "حلقة for",
      "html": `لما تعرف عدد التكرارات مسبقًا. أجزاؤها الثلاثة: تهيئة العداد، شرط الاستمرار، تحديث العداد — مفصولة بفواصل منقوطة.`,
      "code": `#include <iostream>
using namespace std;
int main()
{
    for (int i = 1; i <= 5; i++)
        cout << i << " ";
    cout << endl;
    int sum = 0;
    for (int i = 1; i <= 100; i++)
        sum += i;
    cout << "Sum 1..100 = " << sum << endl;
    return 0;
}`,
      "stdin": "",
      "out": `1 2 3 4 5 
Sum 1..100 = 5050`
    },
    {
      "h": "حلقة while",
      "html": `لما عدد التكرارات مش معروف وبيعتمد على شرط. الشرط بينفحص قبل كل دورة، فإذا غلط من البداية الجسم ما بيتنفذ ولا مرة. مسؤوليتك تحدّث متغير الشرط داخل الجسم وإلا حلقة لانهائية.`,
      "code": `#include <iostream>
using namespace std;
int main()
{
    int n = 27, steps = 0;
    while (n > 1)
    {
        if (n % 2 == 0) n = n / 2;
        else n = 3 * n + 1;
        steps++;
    }
    cout << "Steps to reach 1: " << steps << endl;
    return 0;
}`,
      "stdin": "",
      "out": "Steps to reach 1: 111"
    },
    {
      "h": "حلقة do...while",
      "html": `الجسم بيتنفذ مرة وحدة على الأقل، والشرط بينفحص بعد التنفيذ. مثالية لقوائم الاختيار والتحقق من الإدخال: اعرض واقرأ، وبعدين اسأل أكمل؟`,
      "code": `#include <iostream>
using namespace std;
int main()
{
    int choice;
    do
    {
        cout << "1) Hello  2) Bye  0) Exit: ";
        cin >> choice;
        if (choice == 1) cout << "Hello!" << endl;
        else if (choice == 2) cout << "Bye!" << endl;
    } while (choice != 0);
    cout << "Program ended" << endl;
    return 0;
}`,
      "stdin": "1 0",
      "out": `1) Hello  2) Bye  0) Exit: Hello!
1) Hello  2) Bye  0) Exit: Program ended`
    },
    {
      "h": "أمثلة الملف: العدّ من 1 إلى 10 ومجموع 1 إلى 100",
      "html": `<p>ملف اللاب الخامس يبدأ بأمثلة قصيرة على <code class='inl'>for</code> ثم ينتقل لمجموع الأعداد. لاحظ الترتيب: أول شيء تتأكد منه هو <b>من وين لوين</b> بتحسب، وبعدين <b>شو التحديث</b> بكل دورة.</p>
<ul><li>للطباعة من 1 إلى 10: ابدأ من 1، وشرطك <code class='inl'>i &lt;= 10</code>، وزد واحد كل دورة.</li>
<li>للعد التنازلي: ابدأ من 10، وشرطك <code class='inl'>i &gt;= 1</code>، ونقص واحد.</li>
<li>للأعداد الزوجية: ابدأ من 2 وزد 2 كل دورة.</li>
<li>للمجموع: عرّف <code class='inl'>sum = 0</code> قبل الحلقة، وجمع داخل الحلقة، واطبع بعدها — مو جوّاها.</li></ul>`,
      "code": `#include <iostream>
using namespace std;
int main()
{
    for (int i = 1; i <= 10; i++)  cout << i << "\\t";
    cout << endl;
    for (int i = 10; i >= 1; i--)  cout << i << "\\t";
    cout << endl;
    for (int i = 2; i <= 10; i += 2) cout << i << "\\t";
    cout << endl;
    for (int i = 1; i <= 10; i += 2) cout << i << "\\t";
    cout << endl;
    return 0;
}`,
      "out": `1	2	3	4	5	6	7	8	9	10	
10	9	8	7	6	5	4	3	2	1	
2	4	6	8	10	
1	3	5	7	9`
    },
    {
      "h": "مجموع الأعداد: من 1 إلى 100 ثم من 1 إلى n",
      "html": `<p>هذا نفس مثال الملف: مرة حدود الحلقة ثابتة (100)، ومرة أخرى الحد تجيبه من المستخدم. الفرق بس بالشرط <code class='inl'>i &lt;= n</code> بعد ما تقرأ <code class='inl'>n</code>.</p>`,
      "code": `#include <iostream>
using namespace std;
int main()
{
    int sum = 0;
    for (int i = 1; i <= 100; i++)
        sum = sum + i;
    cout << "sum is : " << sum << endl;

    int n;
    cout << "enter values of n\\n";
    cin >> n;
    int sumn = 0;
    for (int i = 1; i <= n; i++)
        sumn = sumn + i;
    cout << "sumn is : " << sumn << endl;
    return 0;
}`,
      "stdin": "50",
      "out": `sum is : 5050
enter values of n
sumn is : 1275`
    }
  ],
  "deeper": [
    {
      "h": "أي حلقة تختار؟",
      "html": `<div class='tblwrap'><table><tr><th>الحلقة</th><th>متى</th><th>مثال</th></tr><tr><td><span class='mono'>for</span></td><td>عدد التكرارات معروف</td><td>طباعة 1..n، مجموع، مضروب</td></tr><tr><td><span class='mono'>while</span></td><td>التكرار معتمد على شرط وقراءة حتى إيقاف</td><td>Sentinel، أرقام عدد</td></tr><tr><td><span class='mono'>do...while</span></td><td>التنفيذ مرة على الأقل قبل الفحص</td><td>قوائم، إعادة إدخال حتى يصح</td></tr></table></div><div class='note'><b>حلقة لانهائية:</b> إذا الشرط ما بيصير غلط أبدًا — نسيان تحديث العداد، أو شرط باتجاه غلط مثل <code class='inl'>i &gt;= 1</code> مع <code class='inl'>i++</code>. بالمحرّر هنا التشغيل بينقطع بعد مهلة، فإذا علّق برنامجك راجع شرط الحلقة وتحديثها.</div>`
    }
  ],
  "examples": [
    {
      "t": "المضروب Factorial",
      "b": "n! = 1×2×...×n. ابدأ المضروب بـ 1 مش صفر، لأن الضرب بصفر بيصفّر كل شي.",
      "code": `#include <iostream>
using namespace std;
int main()
{
    int n;
    long long fact = 1;
    cout << "n: ";
    cin >> n;
    for (int i = 1; i <= n; i++)
        fact *= i;
    cout << n << "! = " << fact << endl;
    return 0;
}`,
      "stdin": "5",
      "out": "n: 5! = 120"
    },
    {
      "t": "جدول ضرب عدد",
      "b": "حلقة وحدة من 1 لـ 10.",
      "code": `#include <iostream>
using namespace std;
int main()
{
    int n;
    cout << "Number: ";
    cin >> n;
    for (int i = 1; i <= 10; i++)
        cout << n << " x " << i << " = " << n * i << endl;
    return 0;
}`,
      "stdin": "7",
      "out": `Number: 7 x 1 = 7
7 x 2 = 14
7 x 3 = 21
7 x 4 = 28
7 x 5 = 35
7 x 6 = 42
7 x 7 = 49
7 x 8 = 56
7 x 9 = 63
7 x 10 = 70`
    },
    {
      "t": "التحقق من الإدخال بـ do...while",
      "b": "أعد السؤال حتى يدخل المستخدم علامة بين 0 و100.",
      "code": `#include <iostream>
using namespace std;
int main()
{
    int mark;
    do
    {
        cout << "Enter mark (0-100): ";
        cin >> mark;
    } while (mark < 0 || mark > 100);
    cout << "Accepted: " << mark << endl;
    return 0;
}`,
      "stdin": "150 85",
      "out": "Enter mark (0-100): Enter mark (0-100): Accepted: 85"
    },
    {
      "t": "عدّ تنازلي ومجموع الأعداد الزوجية",
      "b": "العداد بينقص بـ i--، والشرط i &gt;= 1.",
      "code": `#include <iostream>
using namespace std;
int main()
{
    for (int i = 5; i >= 1; i--)
        cout << i << " ";
    cout << endl;
    int sum = 0;
    for (int i = 2; i <= 20; i += 2)
        sum += i;
    cout << "Sum of evens 2..20 = " << sum << endl;
    return 0;
}`,
      "stdin": "",
      "out": `5 4 3 2 1 
Sum of evens 2..20 = 110`
    },
    {
      "t": "جمع أعداد موجبة حتى يُدخل سالب (مثال الملف)",
      "b": `حلقة while بشروط إيقاف: البرنامج بيضل يقرأ ويجمع طالما العدد موجب، وأول عدد سالب بيوقف الحلقة بدون ما ينضاف للمجموع. جرّب الإدخال 5 10 3 -1.`,
      "code": `#include <iostream>
using namespace std;
int main()
{
    int number, sum = 0;
    cout << "Enter a number: ";
    cin >> number;
    while (number >= 0)
    {
        sum += number;
        cout << "Enter a number: ";
        cin >> number;
    }
    cout << "\\nThe sum is " << sum << endl;
    return 0;
}`,
      "stdin": "5 10 3 -1",
      "out": `Enter a number: Enter a number: Enter a number: Enter a number: 
The sum is 18`
    },
    {
      "t": "العد التنازلي: do...while من 1 إلى 4",
      "b": `الفرق عن while إن الجسم بينفذ مرة على الأقل حتى لو الشرط كاذب من البداية. هذا مثال الملف: اطبع x ثم زد واحد، وكرر طالما x < 5.`,
      "code": `#include <iostream>
using namespace std;
int main()
{
    int x = 1;
    do
    {
        cout << "X is: " << x << endl;
        x = x + 1;
    } while (x < 5);
    return 0;
}`,
      "out": `X is: 1
X is: 2
X is: 3
X is: 4`
    }
  ],
  "exercises": [
    {
      "q": "اطبع مجموع الأعداد الفردية من 1 إلى n (n من المستخدم).",
      "hint": "إما i += 2 من 1، أو افحص i % 2 == 1.",
      "sol": `#include <iostream>
using namespace std;
int main()
{
    int n, sum = 0;
    cout << "n: ";
    cin >> n;
    for (int i = 1; i <= n; i += 2)
        sum += i;
    cout << "Sum of odds = " << sum << endl;
    return 0;
}`,
      "stdin": "9",
      "out": "n: Sum of odds = 25"
    },
    {
      "q": "احسب قوة عدد: اقرأ base و exp واطبع base مرفوعة لـ exp بدون pow.",
      "hint": "ابدأ النتيجة بـ 1 واضرب بـ base عدد exp مرات.",
      "sol": `#include <iostream>
using namespace std;
int main()
{
    int base, exp;
    long long result = 1;
    cout << "Base and exponent: ";
    cin >> base >> exp;
    for (int i = 1; i <= exp; i++)
        result *= base;
    cout << base << "^" << exp << " = " << result << endl;
    return 0;
}`,
      "stdin": "2 10",
      "out": "Base and exponent: 2^10 = 1024"
    },
    {
      "q": "اطبع متتالية فيبوناتشي أول n حد: 0 1 1 2 3 5 8 ...",
      "hint": "متغيران a و b، كل مرة اطبع a ثم حدّث: next = a + b.",
      "sol": `#include <iostream>
using namespace std;
int main()
{
    int n, a = 0, b = 1;
    cout << "How many terms? ";
    cin >> n;
    for (int i = 1; i <= n; i++)
    {
        cout << a << " ";
        int next = a + b;
        a = b;
        b = next;
    }
    cout << endl;
    return 0;
}`,
      "stdin": "8",
      "out": "How many terms? 0 1 1 2 3 5 8 13"
    },
    {
      "q": `اقرأ أعدادًا حتى يدخل المستخدم عددًا سالبًا، واطبع أكبر عدد موجب دخل (أو رسالة إذا ما دخل ولا عدد).`,
      "hint": "Sentinel: الشرط x >= 0، وحدّث max داخل الحلقة.",
      "sol": `#include <iostream>
using namespace std;
int main()
{
    int x, max = -1;
    cout << "Numbers, negative to stop: ";
    cin >> x;
    while (x >= 0)
    {
        if (x > max) max = x;
        cin >> x;
    }
    if (max == -1) cout << "No numbers entered" << endl;
    else cout << "Max = " << max << endl;
    return 0;
}`,
      "stdin": "5 12 3 -1",
      "out": "Numbers, negative to stop: Max = 12"
    },
    {
      "q": `اقرأ عددين A و B واطبع كل الأعداد بينهما ما عدا التي تقبل القسمة على 4. (مهمة 5)`,
      "hint": "حلقة من A إلى B، وجوّاها if (i % 4 != 0) اطبع i.",
      "sol": `#include <iostream>
using namespace std;
int main()
{
    int a, b;
    cout << "A and B: ";
    cin >> a >> b;
    for (int i = a; i <= b; i++)
        if (i % 4 != 0)
            cout << i << " ";
    cout << endl;
    return 0;
}`,
      "stdin": "3 12",
      "out": "A and B: 3 5 6 7 9 10 11"
    }
  ],
  "quiz": [
    {
      "type": "mcq",
      "q": "كم مرة بيتنفذ جسم: for (int i = 0; i < 5; i++) ؟",
      "opts": [
        "4",
        "5",
        "6",
        "لانهائي"
      ],
      "a": 1,
      "why": "i بتاخذ 0,1,2,3,4 — خمس مرات."
    },
    {
      "type": "mcq",
      "q": "الفرق الجوهري بين while و do...while؟",
      "opts": [
        "do...while أسرع",
        "do...while بتنفذ الجسم مرة على الأقل قبل فحص الشرط",
        "while ما إلها شرط",
        "لا فرق"
      ],
      "a": 1,
      "why": "فحص الشرط بـ do...while بعد التنفيذ، وبـ while قبله."
    },
    {
      "type": "mcq",
      "q": "شو بيعمل continue داخل حلقة؟",
      "opts": [
        "بيطلع من الحلقة نهائيًا",
        "بيتخطى باقي الدورة الحالية وبيكمل للدورة الجاية",
        "بيعيد الحلقة من الأول",
        "بيوقف البرنامج"
      ],
      "a": 1,
      "why": "break للخروج، continue للتخطي."
    },
    {
      "type": "mcq",
      "q": "أي حلقة لانهائية؟",
      "opts": [
        "<code>for (int i=1;i&lt;=5;i++)</code>",
        "<code>int i=1; while(i&lt;=5){ cout&lt;&lt;i; }</code>",
        "<code>for (int i=5;i&gt;=1;i--)</code>",
        "<code>while(false){}</code>"
      ],
      "a": 1,
      "why": "i ما بتتحدث داخل while فالشرط بيضل صح للأبد."
    },
    {
      "type": "mcq",
      "q": "لحساب 5! بنبدأ fact بـ...",
      "opts": [
        "0",
        "1",
        "5",
        "-1"
      ],
      "a": 1,
      "why": "البدء بصفر بيصفّر حاصل الضرب كله؛ عنصر الضرب المحايد 1."
    },
    {
      "type": "predict",
      "q": "شو بيطبع؟",
      "code": `int s = 0;
for (int i = 1; i <= 4; i++)
    s += i;
cout << s;`,
      "opts": [
        "4",
        "6",
        "10",
        "15"
      ],
      "a": 2,
      "why": "1 + 2 + 3 + 4 = 10، والجمع بيصير جوّا الحلقة والطباعة بعدها."
    },
    {
      "type": "fill",
      "q": "أكمل نهاية حلقة do...while:",
      "code": `do {
    cout << x;
    x++;
} while (x < 5)____`,
      "answers": [
        ";"
      ],
      "why": `حلقة do...while لازم تنتهي بفاصلة منقوطة بعد شرطها، خلافًا لـ while العادية.`
    },
    {
      "type": "fix",
      "q": "هذه الحلقة لا تنتهي. أي تحديث يصحّحها؟",
      "code": `for (int i = 1; i <= 5; i--)
    cout << i << " ";`,
      "opts": [
        "i++ بدل i--",
        "i <= 5 تصير i >= 5",
        "حذف cout",
        "int i = 1 تصير int i = 0"
      ],
      "a": 0,
      "why": "i-- بينقص العداد فيبعد عن الشرط i <= 5 ويضل صحيحًا للأبد؛ الصح i++."
    }
  ],
  "source": "Lab C++ — Control Structure: Loops Statements (Lab 5)"
});
