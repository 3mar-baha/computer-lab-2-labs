/* Lab 8 — الدوال Functions
   المصدر: ملفات المختبر المرفقة. المخرجات محققة محليًا بـ g++ ثم على المحرّر. */
window.LABS = window.LABS || [];
window.LABS.push({
  "id": 8,
  "title": "الدوال Functions",
  "en": "Functions — Built-in & User-Defined",
  "goal": `تستخدم الدوال المدمجة الرياضية والعشوائية، وتكتب دوالك الخاصة: تعريفها وإعلانها واستدعاءها، مع المعاملات والقيمة المرجعة.`,
  "explain": [
    {
      "h": "الدوال المدمجة الرياضية cmath",
      "html": `مكتبة <code class='inl'>&lt;cmath&gt;</code> فيها دوال جاهزة. أهمها بهذا اللاب:<div class='tblwrap'><table><tr><th>الدالة</th><th>المعنى</th><th>مثال</th><th>النتيجة</th></tr><tr><td><span class='mono'>fabs(x)</span></td><td>القيمة المطلقة</td><td><span class='mono'>fabs(-7.5)</span></td><td>7.5</td></tr><tr><td><span class='mono'>floor(x)</span></td><td>التقريب للأدنى (الأرضية)</td><td><span class='mono'>floor(3.9)</span></td><td>3</td></tr><tr><td><span class='mono'>ceil(x)</span></td><td>التقريب للأعلى (السقف)</td><td><span class='mono'>ceil(3.1)</span></td><td>4</td></tr><tr><td><span class='mono'>pow(a,b)</span></td><td>القوة a أس b</td><td><span class='mono'>pow(2,10)</span></td><td>1024</td></tr><tr><td><span class='mono'>sqrt(x)</span></td><td>الجذر التربيعي</td><td><span class='mono'>sqrt(81)</span></td><td>9</td></tr></table></div>`,
      "code": `#include <iostream>
#include <cmath>
using namespace std;
int main()
{
    cout << fabs(-7.5) << endl;
    cout << floor(3.9) << endl;
    cout << ceil(3.1) << endl;
    cout << pow(2, 10) << endl;
    cout << sqrt(81) << endl;
    return 0;
}`,
      "stdin": "",
      "out": `7.5
3
4
1024
9`
    },
    {
      "h": "الأعداد العشوائية rand و srand",
      "html": `من مكتبة <code class='inl'>&lt;cstdlib&gt;</code>: <code class='inl'>rand()</code> بيرجع عددًا عشوائيًا بين 0 و RAND_MAX، و<code class='inl'>srand(seed)</code> بيزرع البذرة مرة وحدة ببداية البرنامج. بدون بذرة مختلفة (مثل <code class='inl'>time(0)</code> من <code class='inl'>&lt;ctime&gt;</code>) نفس الأعداد بتتكرر بكل تشغيل. ولحصر العدد بمجال: <code class='inl'>rand() % n</code> بيعطي 0..n-1، و<code class='inl'>rand() % n + 1</code> بيعطي 1..n.`,
      "code": `#include <iostream>
#include <cstdlib>
#include <ctime>
using namespace std;
int main()
{
    srand(time(0));
    for (int i = 1; i <= 5; i++)
        cout << rand() % 6 + 1 << " ";   // حجر نرد 1..6
    cout << endl;
    return 0;
}`,
      "stdin": "",
      "out": "",
      "varies": true
    },
    {
      "h": "الدوال اللي بيكتبها المستخدم",
      "html": `الدالة كتلة كود إلها اسم، بتنفذ مهمة وحدة، وبتستدعيها كل ما احتجتها بدل تكرار الكود. تركيبها: نوع القيمة المرجعة، الاسم، المعاملات بين قوسين، ثم الجسم. و<code class='inl'>return</code> بيرجع النتيجة وبينهي الدالة فورًا.`,
      "code": `#include <iostream>
using namespace std;

int square(int x)
{
    return x * x;
}

int main()
{
    cout << square(5) << endl;    // 25
    cout << square(9) << endl;    // 81
    int y = square(3) + 1;        // 10
    cout << y << endl;
    return 0;
}`,
      "stdin": "",
      "out": `25
81
10`
    },
    {
      "h": "الإعلان المسبق Prototype و void",
      "html": `إذا عرّفت الدالة بعد <code class='inl'>main</code>، لازم تعلن عنها قبلها بسطر بينتهي بفاصلة منقوطة (Prototype) حتى المترجم يعرفها وقت الاستدعاء. والدالة اللي ما بترجع قيمة نوعها <code class='inl'>void</code> وبدون <code class='inl'>return</code> لقيمة.`,
      "code": `#include <iostream>
using namespace std;

void printStars(int n);   // إعلان مسبق
int add(int a, int b);    // إعلان مسبق

int main()
{
    printStars(5);
    cout << add(7, 8) << endl;
    return 0;
}

void printStars(int n)
{
    for (int i = 1; i <= n; i++)
        cout << "*";
    cout << endl;
}

int add(int a, int b)
{
    return a + b;
}`,
      "stdin": "",
      "out": `*****
15`
    }
  ],
  "deeper": [
    {
      "h": "المعاملات والنطاق Scope",
      "html": `<ul><li>المعاملات (Parameters) متغيرات محلية للدالة، والقيم اللي بتمررها بالاستدعاء اسمها Arguments وبتنسخ للمعاملات (Pass by Value): تغيير المعامل داخل الدالة ما بيغيّر المتغير الأصلي.</li><li>المتغير المعرّف داخل دالة ما بينشاف براها (Local Scope).</li><li>نوع القيمة المرجعة لازم يطابق نوع الـ return: دالة int بترجع عددًا صحيحًا.</li><li>فيك تعرّف أكثر من دالة بنفس الاسم إذا اختلفت معاملاتها (Overloading)، مثل add لعددين صحيحين و add لعددين عشريين.</li></ul>`
    }
  ],
  "examples": [
    {
      "t": "مسافة بين نقطتين",
      "b": "قانون المسافة بيجمع pow و sqrt: جذر ((x2-x1)² + (y2-y1)²).",
      "code": `#include <iostream>
#include <cmath>
using namespace std;
int main()
{
    double x1 = 0, y1 = 0, x2 = 3, y2 = 4;
    double d = sqrt(pow(x2 - x1, 2) + pow(y2 - y1, 2));
    cout << "Distance = " << d << endl;
    return 0;
}`,
      "stdin": "",
      "out": "Distance = 5"
    },
    {
      "t": "دالة فحص الأولي",
      "b": "نحوّل نمط لاب 5 لدالة بترجع bool ونستدعيها بحلقة.",
      "code": `#include <iostream>
using namespace std;

bool isPrime(int n)
{
    if (n < 2) return false;
    for (int i = 2; i < n; i++)
        if (n % i == 0) return false;
    return true;
}

int main()
{
    for (int i = 2; i <= 30; i++)
        if (isPrime(i)) cout << i << " ";
    cout << endl;
    return 0;
}`,
      "stdin": "",
      "out": "2 3 5 7 11 13 17 19 23 29"
    },
    {
      "t": "توليد أعداد عشوائية ضمن مجال",
      "b": `srand(time(0)) بتبدأ سلسلة جديدة كل تشغيل، وrand() % (last - first + 1) + first بتحصر الناتج بين first و last.`,
      "code": `#include <iostream>
#include <cstdlib>
#include <ctime>
using namespace std;
int main()
{
    int first = 10, last = 99;
    srand(time(0));
    for (int i = 1; i <= 8; i++)
        cout << rand() % (last - first + 1) + first << " ";
    cout << endl;
    return 0;
}`,
      "stdin": "",
      "out": "",
      "varies": true
    },
    {
      "t": "دالة المضروب ودالة القوة",
      "b": "دالتان بترجعان قيمة وتُستدعيان من main.",
      "code": `#include <iostream>
using namespace std;

long long factorial(int n)
{
    long long f = 1;
    for (int i = 1; i <= n; i++) f *= i;
    return f;
}

int power(int base, int exp)
{
    int r = 1;
    for (int i = 1; i <= exp; i++) r *= base;
    return r;
}

int main()
{
    cout << "6! = " << factorial(6) << endl;
    cout << "3^4 = " << power(3, 4) << endl;
    return 0;
}`,
      "stdin": "",
      "out": `6! = 720
3^4 = 81`
    }
  ],
  "exercises": [
    {
      "q": `اكتب دالة double average(int a, int b, int c) بترجع معدل ثلاث علامات، واستدعها من main بقيم من المستخدم.`,
      "hint": "المجموع / 3.0 حتى النتيجة عشرية.",
      "sol": `#include <iostream>
using namespace std;

double average(int a, int b, int c)
{
    return (a + b + c) / 3.0;
}

int main()
{
    int a, b, c;
    cout << "Three marks: ";
    cin >> a >> b >> c;
    cout << "Average = " << average(a, b, c) << endl;
    return 0;
}`,
      "stdin": "80 90 85",
      "out": "Three marks: Average = 85"
    },
    {
      "q": `اكتب دالة void printLine(int n, char c) بتطبع الحرف c عدد n مرة بسطر واحد، واستخدمها لرسم إطار من النجوم والشرطات.`,
      "hint": "حلقة داخل الدالة، واستدعاءان بمعاملات مختلفة.",
      "sol": `#include <iostream>
using namespace std;

void printLine(int n, char c)
{
    for (int i = 1; i <= n; i++)
        cout << c;
    cout << endl;
}

int main()
{
    printLine(10, '*');
    printLine(10, '-');
    printLine(5, '#');
    return 0;
}`,
      "stdin": "",
      "out": `**********
----------
#####`
    },
    {
      "q": `باستخدام cmath: اقرأ عددًا عشريًا واطبع قيمته المطلقة وأرضيته وسقفه وجذره التربيعي (إذا كان سالبًا اطبع رسالة بدل الجذر).`,
      "hint": "fabs و floor و ceil و sqrt، وافحص الإشارة قبل الجذر.",
      "sol": `#include <iostream>
#include <cmath>
using namespace std;
int main()
{
    double x;
    cout << "Number: ";
    cin >> x;
    cout << "fabs = " << fabs(x) << endl;
    cout << "floor = " << floor(x) << endl;
    cout << "ceil = " << ceil(x) << endl;
    if (x >= 0) cout << "sqrt = " << sqrt(x) << endl;
    else cout << "No real square root" << endl;
    return 0;
}`,
      "stdin": "7.6",
      "out": `Number: fabs = 7.6
floor = 7
ceil = 8
sqrt = 2.75681`
    },
    {
      "q": `اكتب دالة int maxOfThree(int a, int b, int c) بترجع الأكبر بين ثلاثة أعداد بدون استخدام مكتبات.`,
      "hint": "افترض الأول أكبر ثم قارن بالباقي.",
      "sol": `#include <iostream>
using namespace std;

int maxOfThree(int a, int b, int c)
{
    int m = a;
    if (b > m) m = b;
    if (c > m) m = c;
    return m;
}

int main()
{
    cout << maxOfThree(7, 12, 5) << endl;
    cout << maxOfThree(20, 3, 9) << endl;
    return 0;
}`,
      "stdin": "",
      "out": `12
20`
    },
    {
      "q": "ولّد 10 أعداد عشوائية بين 50 و100 واطبعها ومجموعها.",
      "hint": "المجال 50..100: rand() % 51 + 50.",
      "sol": `#include <iostream>
#include <cstdlib>
#include <ctime>
using namespace std;
int main()
{
    srand(time(0));
    int sum = 0;
    for (int i = 1; i <= 10; i++)
    {
        int x = rand() % 51 + 50;
        cout << x << " ";
        sum += x;
    }
    cout << endl << "Sum = " << sum << endl;
    return 0;
}`,
      "stdin": "",
      "out": "",
      "varies": true,
      "checkMode": "rand10"
    }
  ],
  "quiz": [
    {
      "type": "mcq",
      "q": "شو قيمة floor(7.99) و ceil(7.01)؟",
      "opts": [
        "8 و 7",
        "7 و 8",
        "7 و 7",
        "8 و 8"
      ],
      "a": 1,
      "why": "floor للأدنى دائمًا و ceil للأعلى دائمًا مهما كان الكسر."
    },
    {
      "type": "mcq",
      "q": "للحصول على عدد عشوائي بين 1 و 10:",
      "opts": [
        "<code>rand() % 10</code>",
        "<code>rand() % 10 + 1</code>",
        "<code>rand() % 11</code>",
        "<code>rand(1, 10)</code>"
      ],
      "a": 1,
      "why": "rand() % 10 بيعطي 0..9، و+1 بيزيح المجال لـ 1..10."
    },
    {
      "type": "mcq",
      "q": "ليش بنستدعي srand(time(0)) مرة وحدة ببداية البرنامج؟",
      "opts": [
        "لتسريع rand",
        "حتى تتغير البذرة كل تشغيل وما تتكرر نفس الأعداد",
        "لأن rand ما بتشتغل بدونها",
        "لتصفير العداد"
      ],
      "a": 1,
      "why": "بدون بذرة متغيرة، سلسلة الأعداد العشوائية نفسها بتتكرر كل مرة."
    },
    {
      "type": "mcq",
      "q": "دالة معرّفة بعد main وبدك تستدعيها من main، لازم...",
      "opts": [
        "تنقل main لآخر الملف",
        "تكتب إعلانًا مسبقًا Prototype قبل main",
        "تخليها void",
        "ما بصير أبدًا"
      ],
      "a": 1,
      "why": "الـ Prototype بيعرّف المترجم على الدالة قبل استدعائها."
    },
    {
      "type": "mcq",
      "q": "شو نوع دالة بتطبع بس وما بترجع قيمة؟",
      "opts": [
        "int",
        "double",
        "void",
        "bool"
      ],
      "a": 2,
      "why": "void معناها الدالة ما بترجع أي قيمة."
    },
    {
      "type": "mcq",
      "q": "إذا مررت متغيرًا x لدالة غيّرت معاملها، شو بصير بـ x الأصلي؟",
      "opts": [
        "بيتغير معها",
        "ما بيتغير، لأن التمرير بالنسخ Pass by Value",
        "بيتصفّر",
        "خطأ ترجمة"
      ],
      "a": 1,
      "why": "المعامل نسخة من القيمة، والتغيير داخل الدالة ما بيمس الأصلي."
    },
    {
      "type": "predict",
      "q": "شو بيطبع؟ (بعد #include <cmath>)",
      "code": "cout << (int)sqrt(81) + pow(2, 3);",
      "opts": [
        "17",
        "11",
        "9",
        "خطأ ترجمة"
      ],
      "a": 0,
      "why": `sqrt(81) = 9، و pow(2,3) = 8، والمجموع 17. التحويل (int) بيشيل الكسر من الجذر.`
    },
    {
      "type": "fix",
      "q": `الدالة square معرّفة بعد main، والاستدعاء قبلها لا يترجم. ما الحل الأصح؟`,
      "code": `int main() {
    cout << square(5);
}
int square(int x) { return x * x; }`,
      "opts": [
        "إضافة إعلان int square(int); قبل main",
        "نقل cout إلى نهاية الملف",
        "تغيير نوع الدالة إلى void",
        "حذف return"
      ],
      "a": 0,
      "why": `الإعلان المسبق (prototype) يعرّف المترجم بالدالة قبل تعريفها، فيقبل الاستدعاء.`
    },
    {
      "type": "fill",
      "q": "أكمل نوع الدالة التي تطبع ولا ترجع قيمة:",
      "code": `____ printLine(int n)
{
    for (int i = 1; i <= n; i++) cout << "-";
}`,
      "answers": [
        "void"
      ],
      "why": "الدالة اللي ما بترجع قيمة نوعها void، وما لازم فيها return بقيمة."
    }
  ],
  "source": "Lab C++ — Function Part[1] (Lab 8)"
});
