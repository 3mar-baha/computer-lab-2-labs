/* Lab 2 — المقدمة: المتغيرات وأنواع البيانات
   المصدر: ملفات المختبر المرفقة. المخرجات محققة محليًا بـ g++ ثم على المحرّر. */
window.LABS = window.LABS || [];
window.LABS.push({
  "id": 2,
  "title": "المقدمة: المتغيرات وأنواع البيانات",
  "en": "Introduction — Variables & Data Types",
  "goal": `تعرف تعرّف متغيرات بأنواعها الأساسية، وتقرأ من المستخدم بـ cin وتطبع بـ cout، وتفرّق بين أنواع البيانات ومتى تستخدم كل واحد.`,
  "explain": [
    {
      "h": "المتغير Variable",
      "html": `المتغير مكان بالذاكرة إله اسم ونوع وقيمة. قبل ما تستخدم أي متغير لازم تعرّفه (Declaration): النوع ثم الاسم ثم فاصلة منقوطة. وبنفس السطر فيك تعطيه قيمة أولى (Initialization).`,
      "code": `#include <iostream>
using namespace std;
int main()
{
    int age = 18;
    double gpa = 3.75;
    char grade = 'A';
    cout << "Age: " << age << endl;
    cout << "GPA: " << gpa << endl;
    cout << "Grade: " << grade << endl;
    return 0;
}`,
      "stdin": "",
      "out": `Age: 18
GPA: 3.75
Grade: A`
    },
    {
      "h": "أنواع البيانات الأساسية",
      "html": `<div class='tblwrap'><table><tr><th>النوع</th><th>بيخزّن</th><th>مثال</th><th>ملاحظة</th></tr><tr><td><span class='mono'>int</span></td><td>عدد صحيح</td><td><span class='mono'>int x = 25;</span></td><td>بدون كسور</td></tr><tr><td><span class='mono'>double</span></td><td>عدد عشري بدقة عالية</td><td><span class='mono'>double p = 3.14;</span></td><td>الأكثر استخدامًا للكسور</td></tr><tr><td><span class='mono'>float</span></td><td>عدد عشري بدقة أقل</td><td><span class='mono'>float f = 2.5f;</span></td><td>لاحظ حرف f بالأخير</td></tr><tr><td><span class='mono'>char</span></td><td>حرف واحد</td><td><span class='mono'>char c = 'B';</span></td><td>بين علامتي اقتباس مفردة</td></tr><tr><td><span class='mono'>bool</span></td><td>قيمة منطقية</td><td><span class='mono'>bool ok = true;</span></td><td>true أو false بس</td></tr><tr><td><span class='mono'>string</span></td><td>نص كامل</td><td><span class='mono'>string name = "Omar";</span></td><td>بين علامتي تنصيص مزدوجة</td></tr></table></div><div class='note'><b>انتبه:</b> <code class='inl'>'A'</code> حرف (char) و<code class='inl'>"A"</code> نص (string). الخلط بينهم خطأ شائع.</div>`
    },
    {
      "h": "الإدخال من المستخدم cin",
      "html": `<code class='inl'>cin &gt;&gt;</code> بيقرأ قيمة من لوحة المفاتيح وبيخزنها بالمتغير. لاحظ اتجاه الأسهم: بـ <code class='inl'>cout</code> الأسهم طالعة من cout للشاشة <code class='inl'>&lt;&lt;</code>، وبـ <code class='inl'>cin</code> الأسهم داخلة للمتغير <code class='inl'>&gt;&gt;</code>.`,
      "code": `#include <iostream>
using namespace std;
int main()
{
    int x, y;
    cout << "Enter two numbers: ";
    cin >> x >> y;
    cout << "Sum = " << x + y << endl;
    return 0;
}`,
      "stdin": "7 5",
      "out": "Enter two numbers: Sum = 12"
    },
    {
      "h": "تهيئة المتغيرات وعرضها (مثال الملف)",
      "html": `<p>الملف يفرّق بين <b>التعريف</b> (بلا قيمة) و<b>التهيئة</b> (قيمة أولى مع التعريف). هذا مثال الملف كاملًا مع كل الأنواع الأساسية:</p>
<ul><li><code class='inl'>int myNum = 5;</code> تعريف وتهيئة بنفس السطر.</li>
<li><code class='inl'>float myFloatNum = 5.9;</code> بيكفي، لكن <code class='inl'>5.9f</code> أوضح للمترجم.</li>
<li><code class='inl'>bool myBoolean = true;</code> عند الطباعة بـ <code class='inl'>cout</code> بتظهر <b>1</b> لأن true = 1. لو بدك تطبع كلمة true استخدم <code class='inl'>boolalpha</code>.</li>
<li>في أكثر من متغير من نفس النوع: <code class='inl'>int a = 5, b = 6, c = 50;</code>.</li></ul>`,
      "code": `#include <iostream>
using namespace std;
int main()
{
    int myNum = 5;
    double myDoubleNum = 9.98;
    float myFloatNum = 5.9;
    char myLetter = 'D';
    bool myBoolean = true;

    cout << "myNum = " << myNum << endl;
    cout << "myDoubleNum = " << myDoubleNum << endl;
    cout << "myFloatNum = " << myFloatNum << endl;
    cout << "myLetter = " << myLetter << endl;
    cout << "myBoolean = " << myBoolean << endl;

    int x = 5, y = 6;
    int sum = x + y;
    cout << sum << endl;

    int a = 5, b = 6, c = 50;
    cout << a + b + c << endl;
    return 0;
}`,
      "out": `myNum = 5
myDoubleNum = 9.98
myFloatNum = 5.9
myLetter = D
myBoolean = 1
11
61`
    },
    {
      "h": "التعليقات Comments",
      "html": `<p>التعليق شرح للبشر، والمترجم بيتجاهله بالكامل. نوعان:</p>
<ul><li><b>سطر واحد:</b> كل ما بعد <code class='inl'>//</code> حتى نهاية السطر.</li>
<li><b>أكثر من سطر:</b> ما بين <code class='inl'>/*</code> و<code class='inl'>*/</code>.</li></ul>
<p>استخدم التعليقات لتوضيح <b>ليش</b> كتبت الكود، لا لتكرار ما هو واضح منه.</p>`,
      "code": `#include <iostream>
using namespace std;
int main()
{
    // This is a single-line comment
    cout << "Hello, World!" << endl; // Display a message

    /*
        This is a multi-line comment.
        It provides more detailed information about the code.
    */
    return 0;
}`,
      "out": "Hello, World!"
    }
  ],
  "deeper": [
    {
      "h": "قواعد أسماء المتغيرات والثوابت",
      "html": `<ul><li>الاسم بيبدأ بحرف أو <code class='inl'>_</code>، وما بيبدأ برقم، وما فيه مسافات.</li><li>ما بصير تستخدم كلمة محجوزة اسمًا لمتغير مثل <code class='inl'>int</code> أو <code class='inl'>return</code>.</li><li><code class='inl'>age</code> و<code class='inl'>Age</code> متغيران مختلفان (حساسية الأحرف).</li><li>الثابت <code class='inl'>const double PI = 3.14159;</code> قيمته ما بتتغير بعد تعريفه، وأي محاولة لتغييره خطأ ترجمة.</li><li>إذا عرّفت متغير بدون قيمة أولى وقرأته قبل ما تعطيه قيمة، بتطلع قيمة عشوائية من الذاكرة — عوّد حالك تهيّئ المتغيرات دائمًا.</li></ul>`
    },
    {
      "h": "التحويل بين الأنواع Casting",
      "html": `إذا خزّنت عددًا عشريًا بمتغير <code class='inl'>int</code> بينقطع الكسر وما بيتقرّب. والتحويل الصريح بينكتب <code class='inl'>(double)x</code> أو <code class='inl'>double(x)</code>، ورح تحتاجه كثير بقسمة الأعداد الصحيحة باللاب الجاي.`,
      "code": `#include <iostream>
using namespace std;
int main()
{
    double price = 9.99;
    int whole = price;        // الكسر بينقطع
    cout << whole << endl;    // 9
    int a = 7, b = 2;
    cout << a / b << endl;              // 3 قسمة صحيحة
    cout << (double)a / b << endl;      // 3.5
    return 0;
}`,
      "stdin": "",
      "out": `9
3
3.5`
    }
  ],
  "examples": [
    {
      "t": "بطاقة طالب",
      "b": `قراءة اسم وعمر ومعدل وطباعتهم. لاحظ إن <code class='inl'>cin</code> بيوقف عند أول مسافة بالنص.`,
      "code": `#include <iostream>
#include <string>
using namespace std;
int main()
{
    string name;
    int age;
    double gpa;
    cout << "Name: ";
    cin >> name;
    cout << "Age: ";
    cin >> age;
    cout << "GPA: ";
    cin >> gpa;
    cout << name << " is " << age << ", GPA " << gpa << endl;
    return 0;
}`,
      "stdin": "Omar 18 3.75",
      "out": "Name: Age: GPA: Omar is 18, GPA 3.75"
    },
    {
      "t": "تبديل قيمتين Swap",
      "b": "التبديل بيحتاج متغيرًا مؤقتًا temp، وإلا بتضيع القيمة الأولى.",
      "code": `#include <iostream>
using namespace std;
int main()
{
    int a = 5, b = 9, temp;
    temp = a;
    a = b;
    b = temp;
    cout << "a=" << a << " b=" << b << endl;
    return 0;
}`,
      "stdin": "",
      "out": "a=9 b=5"
    }
  ],
  "exercises": [
    {
      "q": "اقرأ طول مستطيل وعرضه (أعداد عشرية) واطبع مساحته ومحيطه.",
      "hint": "المساحة = الطول × العرض، المحيط = 2 × (الطول + العرض).",
      "sol": `#include <iostream>
using namespace std;
int main()
{
    double length, width;
    cout << "Enter length and width: ";
    cin >> length >> width;
    cout << "Area = " << length * width << endl;
    cout << "Perimeter = " << 2 * (length + width) << endl;
    return 0;
}`,
      "stdin": "5 3",
      "out": `Enter length and width: Area = 15
Perimeter = 16`
    },
    {
      "q": `اقرأ درجة حرارة بالمئوي وحوّلها لفهرنهايت: F = C × 9/5 + 32. انتبه لترتيب القسمة حتى ما تطلع النتيجة غلط.`,
      "hint": "اكتب 9.0/5.0 أو اضرب بـ 1.8، لأن 9/5 بقسمة صحيحة = 1.",
      "sol": `#include <iostream>
using namespace std;
int main()
{
    double c;
    cout << "Celsius: ";
    cin >> c;
    double f = c * 9.0 / 5.0 + 32;
    cout << "Fahrenheit = " << f << endl;
    return 0;
}`,
      "stdin": "100",
      "out": "Celsius: Fahrenheit = 212"
    },
    {
      "q": "عرّف ثابتًا PI = 3.14159 واقرأ نصف قطر دائرة واطبع مساحتها.",
      "hint": "المساحة = PI × r × r.",
      "sol": `#include <iostream>
using namespace std;
int main()
{
    const double PI = 3.14159;
    double r;
    cout << "Radius: ";
    cin >> r;
    cout << "Area = " << PI * r * r << endl;
    return 0;
}`,
      "stdin": "2",
      "out": "Radius: Area = 12.5664"
    },
    {
      "q": `اقرأ عدد ثوانٍ كليًا وحوّله لساعات ودقائق وثوانٍ. مثال: 3661 ثانية = ساعة ودقيقة وثانية.`,
      "hint": "الساعات = الثواني / 3600، والباقي بـ %.",
      "sol": `#include <iostream>
using namespace std;
int main()
{
    int total;
    cout << "Seconds: ";
    cin >> total;
    int h = total / 3600;
    int m = (total % 3600) / 60;
    int s = total % 60;
    cout << h << "h " << m << "m " << s << "s" << endl;
    return 0;
}`,
      "stdin": "3661",
      "out": "Seconds: 1h 1m 1s"
    }
  ],
  "quiz": [
    {
      "type": "mcq",
      "q": "أي تعريف صحيح لمتغير حرف؟",
      "opts": [
        "<code>char c = \"A\";</code>",
        "<code>char c = 'A';</code>",
        "<code>char c = A;</code>",
        "<code>char c = 'AB';</code>"
      ],
      "a": 1,
      "why": "الحرف بين اقتباس مفرد، والنص بين تنصيص مزدوج."
    },
    {
      "type": "mcq",
      "q": "شو قيمة x بعد: int x = 7.9; ؟",
      "opts": [
        "8",
        "7.9",
        "7",
        "خطأ ترجمة"
      ],
      "a": 2,
      "why": "تخزين عشري بـ int بيقطع الكسر بدون تقريب."
    },
    {
      "type": "mcq",
      "q": "أي اسم متغير غير صالح؟",
      "opts": [
        "<code>student1</code>",
        "<code>_total</code>",
        "<code>2ndMark</code>",
        "<code>my_mark</code>"
      ],
      "a": 2,
      "why": "الاسم ما بيبدأ برقم."
    },
    {
      "type": "mcq",
      "q": "شو بيطبع: cout << 9 / 2 << endl; ؟",
      "opts": [
        "4.5",
        "4",
        "5",
        "4.0"
      ],
      "a": 1,
      "why": "قسمة عددين صحيحين نتيجتها عدد صحيح، الكسر بينحذف."
    },
    {
      "type": "mcq",
      "q": "أي سطر بيقرأ قيمة ويخزنها بـ age؟",
      "opts": [
        "<code>cin << age;</code>",
        "<code>cout >> age;</code>",
        "<code>cin >> age;</code>",
        "<code>age >> cin;</code>"
      ],
      "a": 2,
      "why": "الإدخال بـ cin وأسهم >> باتجاه المتغير."
    },
    {
      "type": "predict",
      "q": "شو بيطبع البرنامج؟",
      "code": `int x = 7;
double y = 2;
cout << x / y;`,
      "opts": [
        "3",
        "3.5",
        "4",
        "خطأ ترجمة"
      ],
      "a": 1,
      "why": "لأن y من نوع double، القسمة بتصير عشرية والنتيجة 3.5، مو قسمة صحيحة."
    },
    {
      "type": "fill",
      "q": "اكتب نوع المتغير المناسب لتخزين حرف واحد:",
      "code": "____ grade = 'A';",
      "answers": [
        "char"
      ],
      "why": "char بيخزن حرفًا واحدًا بين علامتي اقتباس مفردة."
    },
    {
      "type": "fix",
      "q": "تعريف الحرف التالي خطأ ترجمة. ما التصحيح؟",
      "code": "char grade = \"A\";",
      "opts": [
        "char grade = 'A';",
        "char grade = A;",
        "int grade = \"A\";",
        "char grade = A;"
      ],
      "a": 0,
      "why": "الحرف الواحد بين علامتي اقتباس مفردة ('A')، أما \"A\" فهي نص string."
    }
  ],
  "source": "Lab C++ — Variables and Types (Lab 2)"
});
