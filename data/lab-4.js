/* Lab 4 — جمل الاختيار Selection
   المصدر: ملفات المختبر المرفقة. المخرجات محققة محليًا بـ g++ ثم على المحرّر. */
window.LABS = window.LABS || [];
window.LABS.push({
  "id": 4,
  "title": "جمل الاختيار Selection",
  "en": "Control Structure — Selection Statements",
  "goal": `تتحكم بمسار البرنامج بـ if و if/else وسلسلة else if و switch، وتعرف متى تستخدم كل وحدة.`,
  "explain": [
    {
      "h": "جملة if",
      "html": `إذا الشرط صح، بيتنفذ اللي داخل الأقواس؛ إذا غلط، بيتخطاه البرنامج وبكمل. الشرط دائمًا بين قوسين <code class='inl'>( )</code>.`,
      "code": `#include <iostream>
using namespace std;
int main()
{
    int mark;
    cout << "Enter your mark: ";
    cin >> mark;
    if (mark >= 50)
        cout << "Pass" << endl;
    cout << "Done" << endl;
    return 0;
}`,
      "stdin": "72",
      "out": `Enter your mark: Pass
Done`
    },
    {
      "h": "if / else وسلسلة else if",
      "html": `<code class='inl'>else</code> بتتنفذ إذا الشرط غلط. وإذا عندك أكثر من احتمالين، سلسلة <code class='inl'>else if</code> بتفحص من فوق لتحت وأول شرط صح بيتنفذ وبيوقف الفحص — فترتيب الشروط مهم، من الأعلى للأدنى عادة.`,
      "code": `#include <iostream>
using namespace std;
int main()
{
    int mark;
    cout << "Mark: ";
    cin >> mark;
    if (mark >= 90)
        cout << "A" << endl;
    else if (mark >= 80)
        cout << "B" << endl;
    else if (mark >= 70)
        cout << "C" << endl;
    else if (mark >= 60)
        cout << "D" << endl;
    else if (mark >= 50)
        cout << "E" << endl;
    else
        cout << "F" << endl;
    return 0;
}`,
      "stdin": "83",
      "out": "Mark: B"
    },
    {
      "h": "if متداخلة Nested if",
      "html": `if داخل if: الشرط الداخلي ما بينفحص إلا إذا الخارجي صح. مفيدة لما القرار الثاني بيعتمد على الأول، مثل فحص النجاح ثم فحص التفوق.`,
      "code": `#include <iostream>
using namespace std;
int main()
{
    int mark = 95;
    if (mark >= 50)
    {
        cout << "Pass" << endl;
        if (mark >= 90)
            cout << "Excellent!" << endl;
    }
    else
        cout << "Fail" << endl;
    return 0;
}`,
      "stdin": "",
      "out": `Pass
Excellent!`
    },
    {
      "h": "جملة switch",
      "html": `لما تقارن متغيرًا واحدًا بقيم ثابتة محددة (عدد صحيح أو حرف)، <code class='inl'>switch</code> أنظف من سلسلة if طويلة. كل <code class='inl'>case</code> بتنتهي بـ <code class='inl'>break</code> وإلا التنفيذ بيكمل للحالة اللي بعدها (Fall-through)، و<code class='inl'>default</code> لأي قيمة غير متوقعة.`,
      "code": `#include <iostream>
using namespace std;
int main()
{
    int day;
    cout << "Day number (1-7): ";
    cin >> day;
    switch (day)
    {
        case 1: cout << "Sunday" << endl; break;
        case 2: cout << "Monday" << endl; break;
        case 3: cout << "Tuesday" << endl; break;
        case 4: cout << "Wednesday" << endl; break;
        case 5: cout << "Thursday" << endl; break;
        case 6: cout << "Friday" << endl; break;
        case 7: cout << "Saturday" << endl; break;
        default: cout << "Invalid day" << endl;
    }
    return 0;
}`,
      "stdin": "6",
      "out": "Day number (1-7): Friday"
    }
  ],
  "deeper": [
    {
      "h": "أخطاء قاتلة بهذا اللاب",
      "html": `<ul><li>فاصلة منقوطة بعد الشرط: <code class='inl'>if (x &gt; 5);</code> — هيك جسم الـ if صار جملة فارغة، والسطر اللي بعده بيتنفذ دائمًا.</li><li>نسيان الأقواس <code class='inl'>{ }</code> مع أكثر من جملة: بدون أقواس، بس أول جملة تابعة للشرط والباقي بيتنفذ دائمًا.</li><li>ترتيب شروط else if غلط: إذا حطيت <code class='inl'>mark &gt;= 50</code> قبل <code class='inl'>mark &gt;= 90</code>، علامة 95 رح توقف عند أول شرط وما توصل للتقدير الأعلى.</li><li>نسيان <code class='inl'>break</code> بالـ switch بدون قصد.</li></ul><div class='tip'><b>قاعدة:</b> حط أقواس { } دائمًا حتى لو جملة وحدة. بيحميك لما تضيف سطرًا ثانيًا بعدين.</div>`
    }
  ],
  "examples": [
    {
      "t": "الأكبر بين عددين",
      "b": "مقارنة بسيطة بـ if/else.",
      "code": `#include <iostream>
using namespace std;
int main()
{
    int a, b;
    cout << "Enter two numbers: ";
    cin >> a >> b;
    if (a > b)
        cout << a << " is larger" << endl;
    else if (b > a)
        cout << b << " is larger" << endl;
    else
        cout << "Equal" << endl;
    return 0;
}`,
      "stdin": "9 4",
      "out": "Enter two numbers: 9 is larger"
    },
    {
      "t": "حاسبة بسيطة بـ switch على حرف",
      "b": "الـ switch بيشتغل على char كمان، وكل حالة عملية.",
      "code": `#include <iostream>
using namespace std;
int main()
{
    double a, b;
    char op;
    cout << "Enter: number operator number: ";
    cin >> a >> op >> b;
    switch (op)
    {
        case '+': cout << a + b << endl; break;
        case '-': cout << a - b << endl; break;
        case '*': cout << a * b << endl; break;
        case '/':
            if (b != 0) cout << a / b << endl;
            else cout << "Cannot divide by zero" << endl;
            break;
        default: cout << "Unknown operator" << endl;
    }
    return 0;
}`,
      "stdin": "6 * 7",
      "out": "Enter: number operator number: 42"
    },
    {
      "t": "سنة كبيسة؟",
      "b": `السنة كبيسة إذا بتقبل القسمة على 400، أو بتقبل على 4 وما بتقبل على 100.`,
      "code": `#include <iostream>
using namespace std;
int main()
{
    int year;
    cout << "Year: ";
    cin >> year;
    if ((year % 400 == 0) || (year % 4 == 0 && year % 100 != 0))
        cout << "Leap year" << endl;
    else
        cout << "Not leap" << endl;
    return 0;
}`,
      "stdin": "2024",
      "out": "Year: Leap year"
    }
  ],
  "exercises": [
    {
      "q": "اقرأ عددًا واطبع Positive أو Negative أو Zero.",
      "hint": "ثلاث احتمالات: سلسلة else if.",
      "sol": `#include <iostream>
using namespace std;
int main()
{
    int n;
    cout << "Number: ";
    cin >> n;
    if (n > 0) cout << "Positive" << endl;
    else if (n < 0) cout << "Negative" << endl;
    else cout << "Zero" << endl;
    return 0;
}`,
      "stdin": "-3",
      "out": "Number: Negative"
    },
    {
      "q": `اقرأ ثلاث علامات واحسب المعدل، ثم اطبع التقدير: 90+ ممتاز، 80+ جيد جدًا، 70+ جيد، 60+ مقبول، غير هيك ضعيف.`,
      "hint": "المعدل عشري: اقسم على 3.0.",
      "sol": `#include <iostream>
using namespace std;
int main()
{
    int a, b, c;
    cout << "Three marks: ";
    cin >> a >> b >> c;
    double avg = (a + b + c) / 3.0;
    cout << "Average = " << avg << endl;
    if (avg >= 90) cout << "Excellent" << endl;
    else if (avg >= 80) cout << "Very Good" << endl;
    else if (avg >= 70) cout << "Good" << endl;
    else if (avg >= 60) cout << "Acceptable" << endl;
    else cout << "Weak" << endl;
    return 0;
}`,
      "stdin": "88 92 84",
      "out": `Three marks: Average = 88
Very Good`
    },
    {
      "q": `اقرأ شهرًا برقمه (1-12) واطبع عدد أيامه بـ switch، واعتبر شباط 28 يومًا. اجمع الشهور اللي إلها نفس عدد الأيام بحالات متتالية بدون break بينها.`,
      "hint": "case 1: case 3: ... cout << 31; break;",
      "sol": `#include <iostream>
using namespace std;
int main()
{
    int month;
    cout << "Month (1-12): ";
    cin >> month;
    switch (month)
    {
        case 1: case 3: case 5: case 7:
        case 8: case 10: case 12:
            cout << "31 days" << endl; break;
        case 4: case 6: case 9: case 11:
            cout << "30 days" << endl; break;
        case 2:
            cout << "28 days" << endl; break;
        default:
            cout << "Invalid month" << endl;
    }
    return 0;
}`,
      "stdin": "4",
      "out": "Month (1-12): 30 days"
    },
    {
      "q": `اقرأ عمر شخص واطبع فئته: أقل من 13 طفل، 13-19 مراهق، 20-59 بالغ، 60+ مسن.`,
      "hint": "شروط بحدود: age < 13 ثم age <= 19 وهكذا.",
      "sol": `#include <iostream>
using namespace std;
int main()
{
    int age;
    cout << "Age: ";
    cin >> age;
    if (age < 13) cout << "Child" << endl;
    else if (age <= 19) cout << "Teenager" << endl;
    else if (age <= 59) cout << "Adult" << endl;
    else cout << "Senior" << endl;
    return 0;
}`,
      "stdin": "18",
      "out": "Age: Teenager"
    },
    {
      "q": `اقرأ عددًا واطبع: Divisible by 3، أو Divisible by 5، أو Divisible by both، أو Divisible by neither. (مهمة 2)`,
      "hint": `استخدم % للفحص، وابدأ بالحالة اللي بتجمع الشرطين (both) قبل الحالات المفردة.`,
      "sol": `#include <iostream>
using namespace std;
int main()
{
    int n;
    cout << "N: ";
    cin >> n;
    if (n % 3 == 0 && n % 5 == 0)
        cout << "Divisible by both" << endl;
    else if (n % 3 == 0)
        cout << "Divisible by 3" << endl;
    else if (n % 5 == 0)
        cout << "Divisible by 5" << endl;
    else
        cout << "Divisible by neither" << endl;
    return 0;
}`,
      "stdin": "15",
      "out": "N: Divisible by both"
    }
  ],
  "quiz": [
    {
      "type": "mcq",
      "q": "شو بيطبع الكود؟ int x = 3; if (x > 5) cout << \"A\"; cout << \"B\";",
      "opts": [
        "A",
        "B",
        "AB",
        "ولا شي"
      ],
      "a": 1,
      "why": "الشرط غلط فـ A ما بتنطبع، و B برا الـ if فبتنطبع دائمًا."
    },
    {
      "type": "mcq",
      "q": "شو مشكلة: if (mark >= 50); cout << \"Pass\"; ؟",
      "opts": [
        "لا مشكلة",
        "الفاصلة المنقوطة بتنهي الـ if فالطباعة بتصير دائمًا",
        "mark لازم تكون double",
        "cout غلط"
      ],
      "a": 1,
      "why": "الـ ; بعد الشرط بتخلي جسم الـ if فارغًا."
    },
    {
      "type": "mcq",
      "q": "بـ switch، شو بصير إذا نسيت break بعد case؟",
      "opts": [
        "خطأ ترجمة",
        "التنفيذ بيكمل للحالات اللي بعدها",
        "البرنامج بيوقف",
        "بيرجع لبداية switch"
      ],
      "a": 1,
      "why": "بدون break بيصير fall-through وبيتنفذ اللي بعده."
    },
    {
      "type": "mcq",
      "q": "أي ترتيب صحيح لشروط التقدير بسلسلة else if؟",
      "opts": [
        "من الأدنى للأعلى: >=50 ثم >=90",
        "من الأعلى للأدنى: >=90 ثم >=80...",
        "الترتيب ما بيفرق",
        "حسب الأبجدية"
      ],
      "a": 1,
      "why": "أول شرط صح بيوقف الفحص، فالأعلى لازم ينفحص أول."
    },
    {
      "type": "mcq",
      "q": "switch بتشتغل على أي نوع؟",
      "opts": [
        "double و string",
        "int و char",
        "bool بس",
        "أي نوع"
      ],
      "a": 1,
      "why": "switch للمقارنة بقيم ثابتة صحيحة أو حرفية، مش عشرية ولا نصية."
    },
    {
      "type": "fix",
      "q": "الكود التالي فيه خطأ منطقي: الشرط دائمًا صحيح. أي سطر يصحّحه؟",
      "code": `if (mark = 50)
    cout << "Pass";`,
      "opts": [
        "if (mark == 50)",
        "if (mark = 50;)",
        "if mark == 50",
        "if (mark != 50)"
      ],
      "a": 0,
      "why": `= إسناد وليس مقارنة، ونتيجته 50 (صحيحة دائمًا). المقارنة الصحيحة هي ==.`
    },
    {
      "type": "fill",
      "q": "أكمل الأمر الذي يمنع الانتقال للحالة التالية في switch:",
      "code": `case 1:
    cout << "One";
    ____;`,
      "answers": [
        "break"
      ],
      "why": "بدون break بينتقل التنفيذ للحالة التالية (fall-through)."
    },
    {
      "type": "predict",
      "q": "شو بيطبع هذا البرنامج؟",
      "code": `int mark = 85;
if (mark >= 90) cout << "A";
else if (mark >= 80) cout << "B";
else cout << "C";`,
      "opts": [
        "A",
        "B",
        "C",
        "لا شيء"
      ],
      "a": 1,
      "why": "أول شرط غلط (85 < 90) فينتقل للثاني، و85 >= 80 صح فيطبع B ويتوقف."
    }
  ],
  "source": "Lab C++ — Control Structure: Selection Statements (Lab 4)"
});
