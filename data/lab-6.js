/* Lab 6 — تطبيقات الحلقات: أنماط المسائل
   المصدر: ملفات المختبر المرفقة. المخرجات محققة محليًا بـ g++ ثم على المحرّر. */
window.LABS = window.LABS || [];
window.LABS.push({
  "id": 6,
  "title": "تطبيقات الحلقات: أنماط المسائل",
  "en": "Loops in Practice — Problem Patterns",
  "goal": `تطبّق الحلقات على أنماط مسائل المختبر: العدّ والمجموع والمتوسط، أكبر وأصغر قيمة، القراءة حتى قيمة إيقاف، وأرقام العدد — نفس أنماط مهام الشروط والحلقات.`,
  "explain": [
    {
      "h": "كيف تحل أي مسألة عملية؟",
      "html": `<ol><li><b>افهم المطلوب:</b> شو المدخلات؟ وشو المخرجات بالضبط؟</li><li><b>جرّب يدويًا:</b> خذ مثالًا صغيرًا واحسب النتيجة على ورقة قبل الكود.</li><li><b>حدد الأنماط:</b> عدّاد؟ مجموع؟ أكبر قيمة؟ قراءة حتى قيمة إيقاف؟</li><li><b>اكتب وجرّب:</b> شغّل بمثالك اليدوي وقارن، ثم جرّب حالة حدّية (صفر، قيمة وحدة، قيم سالبة).</li></ol>`
    },
    {
      "h": "نمط ١: العدّاد والمجموع والمتوسط",
      "html": `ثلاثة متغيرات بترافق أغلب المسائل: <code class='inl'>count</code> بيعدّ، <code class='inl'>sum</code> بيجمع، والمتوسط = المجموع ÷ العدّاد. هيّئهم بصفر قبل الحلقة دائمًا.`,
      "code": `#include <iostream>
using namespace std;
int main()
{
    int n, mark, sum = 0;
    cout << "How many marks? ";
    cin >> n;
    for (int i = 1; i <= n; i++)
    {
        cout << "Mark " << i << ": ";
        cin >> mark;
        sum += mark;
    }
    cout << "Sum = " << sum << endl;
    cout << "Average = " << (double)sum / n << endl;
    return 0;
}`,
      "stdin": "3 80 90 100",
      "out": `How many marks? Mark 1: Mark 2: Mark 3: Sum = 270
Average = 90`
    },
    {
      "h": "نمط ٢: أكبر وأصغر قيمة",
      "html": `ابدأ بأول قيمة مدخلة أو بقيمة صغيرة جدًا، وبكل مرة قارن وحدّث. الغلطة الشائعة: تهيئة الأكبر بصفر، فإذا كل القيم سالبة بتطلع النتيجة صفر غلط.`,
      "code": `#include <iostream>
using namespace std;
int main()
{
    int n, x, max, min;
    cout << "How many numbers? ";
    cin >> n;
    cout << "Number 1: ";
    cin >> x;
    max = min = x;
    for (int i = 2; i <= n; i++)
    {
        cout << "Number " << i << ": ";
        cin >> x;
        if (x > max) max = x;
        if (x < min) min = x;
    }
    cout << "Max = " << max << ", Min = " << min << endl;
    return 0;
}`,
      "stdin": "4 7 -2 15 3",
      "out": `How many numbers? Number 1: Number 2: Number 3: Number 4: Max = 15, Min = -2`
    },
    {
      "h": "نمط ٣: القراءة حتى قيمة إيقاف Sentinel",
      "html": `لما ما تعرف عدد القيم مسبقًا، اتفق مع المستخدم على قيمة إيقاف مثل ‎-1‎ أو 0. اقرأ أول قيمة قبل الحلقة، وبنهاية كل دورة اقرأ اللي بعدها — هيك قيمة الإيقاف نفسها ما بتدخل بالحساب.`,
      "code": `#include <iostream>
using namespace std;
int main()
{
    int x, count = 0, sum = 0;
    cout << "Enter numbers, -1 to stop: ";
    cin >> x;
    while (x != -1)
    {
        sum += x;
        count++;
        cin >> x;
    }
    cout << "Count = " << count << ", Sum = " << sum << endl;
    if (count > 0)
        cout << "Average = " << (double)sum / count << endl;
    return 0;
}`,
      "stdin": "10 20 30 -1",
      "out": `Enter numbers, -1 to stop: Count = 3, Sum = 60
Average = 20`
    },
    {
      "h": "نمط ٤: أرقام العدد",
      "html": `بـ <code class='inl'>n % 10</code> بتاخذ آخر رقم، وبـ <code class='inl'>n /= 10</code> بتحذفه. كرر حتى يصير العدد صفرًا: هيك بتعدّ الأرقام وبتجمعها وبتعكس العدد بنفس الفكرة.`,
      "code": `#include <iostream>
using namespace std;
int main()
{
    int n, sum = 0, rev = 0, count = 0;
    cout << "Enter a number: ";
    cin >> n;
    int temp = n;
    while (temp > 0)
    {
        int digit = temp % 10;
        sum += digit;
        rev = rev * 10 + digit;
        count++;
        temp /= 10;
    }
    cout << "Digits = " << count << endl;
    cout << "Sum of digits = " << sum << endl;
    cout << "Reversed = " << rev << endl;
    return 0;
}`,
      "stdin": "1234",
      "out": `Enter a number: Digits = 4
Sum of digits = 10
Reversed = 4321`
    },
    {
      "h": "نمط ٥: نمط البحث (هل يوجد قاسم؟)",
      "html": `<p>بعض المسائل ما بدها عدّ ولا مجموع، بدها <b>بحث</b>: هل يتحقق شرط معين؟ مثال الأولي: دوّر على قاسم بين 2 و n-1، وأول ما تلاقي واحد اطبع "ليس أوليًا" واخرج. إذا خلصت الحلقة بدون قاسم فهو أولي. هذا النمط يستخدم <code class='inl'>break</code> أو متغير <code class='inl'>bool</code>.</p>`
    }
  ],
  "deeper": [
    {
      "h": "تتبّع الحلقة على الورق (Trace) وأخطاء العدّ",
      "html": `<p>قبل ما تشغّل أي مسألة فيك تتبع الحلقة بجدول صغير على الورق. هذا التتبع لمجموع <code class='inl'>1..4</code>:</p>
<div class='tblwrap'><table><tr><th>الدورة</th><th>i</th><th>sum قبل الجسم</th><th>sum بعده</th></tr>
<tr><td>1</td><td>1</td><td>0</td><td>1</td></tr>
<tr><td>2</td><td>2</td><td>1</td><td>3</td></tr>
<tr><td>3</td><td>3</td><td>3</td><td>6</td></tr>
<tr><td>4</td><td>4</td><td>6</td><td>10</td></tr></table></div>
<ul><li><b>خطأ الحد:</b> شرط <code class='inl'>i &lt; n</code> بدل <code class='inl'>i &lt;= n</code> بتنقص آخر قيمة. عدّ على أصابعك دورة واحدة قبل ما تحكم.</li>
<li><b>خطأ التهيئة:</b> للمجموع ابدأ 0، وللضرب ابدأ 1، وللأكبر ابدأ بأول قيمة دخلت — مش 0، إلا إذا كانت كل القيم موجبة ومتأكد.</li>
<li><b>خطأ التصفير:</b> إذا الحلقة الداخلية بتجمع شي بدورة خارجية، صفّر متغيرها جوّا الحلقة الخارجية.</li>
<li><b>خطأ القسمة:</b> قبل ما تحسب المتوسط تأكد أن العداد أكبر من صفر، وإلا بتقسم على صفر.</li>
<li><b>خطأ التحديث:</b> إذا نسيت <code class='inl'>i++</code>، الشرط بيضل صح للأبد = حلقة لانهائية.</li></ul>
<div class='tip'><b>قاعدة عملية:</b> إذا الناتج غريب، اطبع قيم المتغيرات جوّا الحلقة بـ <code class='inl'>cout</code> مؤقتًا؛ هذا أسرع من التخمين.</div>`
    }
  ],
  "examples": [
    {
      "t": "عدّ الناجحين والراسبين",
      "b": "عدّادان وشرط داخل حلقة قراءة.",
      "code": `#include <iostream>
using namespace std;
int main()
{
    int n, mark, pass = 0, fail = 0;
    cout << "How many students? ";
    cin >> n;
    for (int i = 1; i <= n; i++)
    {
        cout << "Mark: ";
        cin >> mark;
        if (mark >= 50) pass++;
        else fail++;
    }
    cout << "Pass = " << pass << ", Fail = " << fail << endl;
    return 0;
}`,
      "stdin": "5 70 40 90 55 30",
      "out": "How many students? Mark: Mark: Mark: Mark: Mark: Pass = 3, Fail = 2"
    },
    {
      "t": "ثاني أكبر قيمة",
      "b": `لما تيجي قيمة أكبر من الأكبر، الأكبر القديم بيصير الثاني. وإلا إذا أكبر من الثاني ومو مساوية للأكبر، حدّث الثاني.`,
      "code": `#include <iostream>
using namespace std;
int main()
{
    int n, x, first, second;
    cout << "How many numbers? ";
    cin >> n;
    cin >> first >> second;
    if (second > first) { int t = first; first = second; second = t; }
    for (int i = 3; i <= n; i++)
    {
        cin >> x;
        if (x > first) { second = first; first = x; }
        else if (x > second && x != first) second = x;
    }
    cout << "Largest = " << first << ", Second = " << second << endl;
    return 0;
}`,
      "stdin": "5 4 9 1 7 3",
      "out": "How many numbers? Largest = 9, Second = 7"
    }
  ],
  "exercises": [
    {
      "q": `اقرأ أعدادًا حتى يدخل المستخدم 0، واطبع عدد الأعداد الزوجية والفردية (بدون الصفر نفسه).`,
      "hint": "Sentinel بصفر، وداخل الحلقة افحص x % 2.",
      "sol": `#include <iostream>
using namespace std;
int main()
{
    int x, even = 0, odd = 0;
    cout << "Numbers, 0 to stop: ";
    cin >> x;
    while (x != 0)
    {
        if (x % 2 == 0) even++;
        else odd++;
        cin >> x;
    }
    cout << "Even = " << even << ", Odd = " << odd << endl;
    return 0;
}`,
      "stdin": "3 4 6 7 0",
      "out": "Numbers, 0 to stop: Even = 2, Odd = 2"
    },
    {
      "q": `اقرأ عددًا واطبع هل هو عدد أولي أم لا (الأولي يقبل القسمة على 1 ونفسه بس).`,
      "hint": `جرّب القسمة على كل الأعداد من 2 لحد n-1، وإذا لقيت قاسمًا فمش أولي. استخدم متغير bool و break.`,
      "sol": `#include <iostream>
using namespace std;
int main()
{
    int n;
    cout << "Number: ";
    cin >> n;
    bool prime = (n > 1);
    for (int i = 2; i < n; i++)
    {
        if (n % i == 0) { prime = false; break; }
    }
    if (prime) cout << "Prime" << endl;
    else cout << "Not prime" << endl;
    return 0;
}`,
      "stdin": "17",
      "out": "Number: Prime"
    },
    {
      "q": `اقرأ عددًا واطبع هل هو عدد كامل Perfect: مجموع قواسمه الأصغر منه يساويه، مثل 6 = 1+2+3 و28.`,
      "hint": "اجمع كل i من 1 لحد n-1 إذا n % i == 0.",
      "sol": `#include <iostream>
using namespace std;
int main()
{
    int n, sum = 0;
    cout << "Number: ";
    cin >> n;
    for (int i = 1; i < n; i++)
        if (n % i == 0) sum += i;
    if (sum == n) cout << "Perfect" << endl;
    else cout << "Not perfect" << endl;
    return 0;
}`,
      "stdin": "28",
      "out": "Number: Perfect"
    },
    {
      "q": "اقرأ نصًا (كلمة وحدة) وعدّ حروف العلة فيه a e i o u.",
      "hint": "مرّ على حروف النص بمؤشر i من 0 لحد length()-1 وقارن كل حرف.",
      "sol": `#include <iostream>
#include <string>
using namespace std;
int main()
{
    string s;
    cout << "Word: ";
    cin >> s;
    int count = 0;
    for (int i = 0; i < (int)s.length(); i++)
    {
        char c = s[i];
        if (c=='a' || c=='e' || c=='i' || c=='o' || c=='u')
            count++;
    }
    cout << "Vowels = " << count << endl;
    return 0;
}`,
      "stdin": "computer",
      "out": "Word: Vowels = 3"
    },
    {
      "q": `اقرأ عددًا صحيحًا، وإذا كان موجبًا اطبع مجموع أرقامه، وإذا كان سالبًا اطبع Invalid Input. (مهمة 1 من ملف المهام)`,
      "hint": `الشرط أولًا: إذا n < 0 اطبع الرسالة وخلص. بعدها استخدم n % 10 لآخر رقم و n / 10 لحذفه، وكرر حتى n يصير 0.`,
      "sol": `#include <iostream>
using namespace std;
int main()
{
    int n;
    cout << "N: ";
    cin >> n;
    if (n < 0)
    {
        cout << "Invalid Input" << endl;
        return 0;
    }
    int sum = 0;
    while (n > 0)
    {
        sum += n % 10;
        n = n / 10;
    }
    cout << "Sum of digits = " << sum << endl;
    return 0;
}`,
      "stdin": "4729",
      "out": "N: Sum of digits = 22"
    },
    {
      "q": `اقرأ عددًا واطبع أصغر قاسم له أكبر من 1، وإذا ما إله قاسم اطبع Prime Number. (مهمة 17)`,
      "hint": `دوّر من 2 إلى n-1، وأول ما تلاقي n % i == 0 اطبع i واخرج. إذا الحلقة خلصت بدون قاسم فالعدد أولي.`,
      "sol": `#include <iostream>
using namespace std;
int main()
{
    int n;
    cout << "N: ";
    cin >> n;
    for (int i = 2; i < n; i++)
    {
        if (n % i == 0)
        {
            cout << "Smallest divisor = " << i << endl;
            return 0;
        }
    }
    cout << "Prime Number" << endl;
    return 0;
}`,
      "stdin": "49",
      "out": "N: Smallest divisor = 7"
    }
  ],
  "quiz": [
    {
      "type": "mcq",
      "q": "ليش بنهيّئ sum = 0 قبل الحلقة؟",
      "opts": [
        "شكل بس",
        "لأن المتغير بدون قيمة أولى فيه قيمة عشوائية من الذاكرة",
        "حتى الحلقة تشتغل أسرع",
        "لأن sum لازم تكون صفرًا دائمًا"
      ],
      "a": 1,
      "why": "المتغير المحلي بدون تهيئة قيمته غير معرفة، والمجموع بيطلع غلط."
    },
    {
      "type": "mcq",
      "q": "بنمط الـ Sentinel، ليش بنقرأ أول قيمة قبل الحلقة؟",
      "opts": [
        "حتى نفحصها بالشرط قبل معالجتها، فما تدخل قيمة الإيقاف بالحساب",
        "لأن cin ما بتشتغل داخل حلقة",
        "لتسريع البرنامج",
        "مش لازم، أي ترتيب بيشتغل"
      ],
      "a": 0,
      "why": "القراءة الأولى بتخلي الشرط يفحص القيمة قبل ما تنحسب."
    },
    {
      "type": "mcq",
      "q": "إذا n = 502، شو قيمة n % 10 و n / 10؟",
      "opts": [
        "2 و 50",
        "50 و 2",
        "2 و 5",
        "0 و 50"
      ],
      "a": 0,
      "why": "% 10 بيعطي آخر رقم، و / 10 بيحذفه."
    },
    {
      "type": "mcq",
      "q": "غلطة تهيئة max = 0 بتظهر لما...",
      "opts": [
        "كل القيم موجبة",
        "كل القيم سالبة",
        "في قيمة صفر بين القيم",
        "عدد القيم كبير"
      ],
      "a": 1,
      "why": "إذا كل القيم سالبة، صفر أكبر منهم كلهم وبيطلع هو الأكبر غلط."
    },
    {
      "type": "mcq",
      "q": "لحساب متوسط صحيح بعشري من sum و count صحيحين، الصح:",
      "opts": [
        "<code>sum / count</code>",
        "<code>(double)sum / count</code>",
        "<code>sum / count * 1.0</code> بعد القسمة",
        "<code>double(sum / count)</code>"
      ],
      "a": 1,
      "why": "التحويل لازم يصير قبل القسمة، وإلا القسمة الصحيحة بتقطع الكسر أولًا."
    },
    {
      "type": "predict",
      "q": "شو بيطبع؟",
      "code": `int n = 507;
cout << n % 10 << " " << n / 10 % 10;`,
      "opts": [
        "7 0",
        "7 5",
        "5 7",
        "0 7"
      ],
      "a": 0,
      "why": "n % 10 = 7 (آخر رقم)، وn / 10 = 50 ثم 50 % 10 = 0 (الرقم اللي قبله)."
    },
    {
      "type": "fix",
      "q": `البحث عن الأكبر فيه خطأ: إذا كانت كل الأعداد سالبة بيرجع 0. أي تهيئة أصح؟`,
      "code": `int max = 0;
for (int i = 0; i < n; i++) {
    cin >> x;
    if (x > max) max = x;
}`,
      "opts": [
        "اجعل max = x بعد قراءة أول عدد",
        "اجعل max = 1",
        "اجعل max = -1",
        "احذف الشرط if"
      ],
      "a": 0,
      "why": `تهيئة الأكبر بقيمة عشوائية (0) تفسد النتيجة؛ الصح أن تبدأ بأول قيمة فعلية من الإدخال.`
    },
    {
      "type": "fill",
      "q": "أكمل شرط حلقة استخراج أرقام العدد (بتوقف لما n تصير صفر):",
      "code": `while (n ____ 0)
{
    sum += n % 10;
    n = n / 10;
}`,
      "answers": [
        ">",
        "!=0",
        ">0"
      ],
      "why": `الشرط n > 0 (أو n != 0 للأعداد الموجبة) بيخلي الحلقة تكمل لحد ما تنتهي أرقام العدد.`
    }
  ],
  "source": "الحلقات: ملف Lab (6) المصوّر + ملف مهام الشروط والحلقات (21 مهمة)"
});
