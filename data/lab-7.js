/* Lab 7 — الحلقات المتداخلة Nested Loops
   المصدر: ملفات المختبر المرفقة. المخرجات محققة محليًا بـ g++ ثم على المحرّر. */
window.LABS = window.LABS || [];
window.LABS.push({
  "id": 7,
  "title": "الحلقات المتداخلة Nested Loops",
  "en": "Nested Loops",
  "goal": `تحط حلقة داخل حلقة لطباعة الجداول والأنماط النجمية، وتفهم دورات الحلقة الداخلية، وتستخدم break و continue صح.`,
  "explain": [
    {
      "h": "الفكرة الأساسية",
      "html": `حلقة متداخلة = حلقة (داخلية) داخل جسم حلقة ثانية (خارجية). بكل دورة وحدة من الخارجية، الداخلية بتلف كل دوراتها من الأول. فإذا الخارجية 3 والداخلية 4، الجسم الداخلي بيتنفذ 3×4 = 12 مرة.`,
      "code": `#include <iostream>
using namespace std;
int main()
{
    for (int i = 1; i <= 3; i++)
    {
        for (int j = 1; j <= 4; j++)
            cout << "(" << i << "," << j << ") ";
        cout << endl;
    }
    return 0;
}`,
      "stdin": "",
      "out": `(1,1) (1,2) (1,3) (1,4) 
(2,1) (2,2) (2,3) (2,4) 
(3,1) (3,2) (3,3) (3,4)`
    },
    {
      "h": "جدول الضرب الكامل",
      "html": `الخارجية للصفوف والداخلية للأعمدة، و<code class='inl'>\\t</code> للمحاذاة. هذا النمط (صف × عمود) هو أساس التعامل مع المصفوفات لاحقًا.`,
      "code": `#include <iostream>
using namespace std;
int main()
{
    for (int i = 1; i <= 5; i++)
    {
        for (int j = 1; j <= 5; j++)
            cout << i * j << "\\t";
        cout << endl;
    }
    return 0;
}`,
      "stdin": "",
      "out": `1	2	3	4	5	
2	4	6	8	10	
3	6	9	12	15	
4	8	12	16	20	
5	10	15	20	25`
    },
    {
      "h": "الأنماط النجمية: المستطيل والمثلث",
      "html": `بالمستطيل الداخلية ثابتة. بالمثلث عدد النجوم بكل صف بيعتمد على رقم الصف: الداخلية بتلف من 1 لحد <code class='inl'>i</code>. هاي هي الخدعة كلها بأنماط الرسومات: حدّ الداخلية دالة برقم الصف.`,
      "code": `#include <iostream>
using namespace std;
int main()
{
    int n = 5;
    for (int i = 1; i <= n; i++)
    {
        for (int j = 1; j <= i; j++)
            cout << "*";
        cout << endl;
    }
    return 0;
}`,
      "stdin": "",
      "out": `*
**
***
****
*****`
    },
    {
      "h": "المثلث المعكوس والهرم",
      "html": `المثلث المعكوس: الداخلية من 1 لحد <code class='inl'>n - i + 1</code>. الهرم بيحتاج حلقتين داخليتين: وحدة للمسافات قبل النجوم، ووحدة للنجوم وعددها فردي بيزيد 2 كل صف.`,
      "code": `#include <iostream>
using namespace std;
int main()
{
    int n = 4;
    for (int i = 1; i <= n; i++)
    {
        for (int j = 1; j <= n - i; j++)
            cout << " ";
        for (int j = 1; j <= 2 * i - 1; j++)
            cout << "*";
        cout << endl;
    }
    return 0;
}`,
      "stdin": "",
      "out": `   *
  ***
 *****
*******`
    },
    {
      "h": "الحلقة المتداخلة while: نمط علامة X",
      "html": `<p>نفس فكرة الحلقتين المتداخلتين، بس بـ <code class='inl'>while</code>: الخارجية بتمثل الصفوف، والداخلية بتمثل الأعمدة. الشرط <code class='inl'>j == i || j == (5 + 1 - i)</code> بيطبع <code class='inl'>$</code> على القطرين، وغير هيك مسافة.</p>`,
      "code": `#include <iostream>
using namespace std;
int main()
{
    int i = 1;
    while (i <= 5)
    {
        int j = 1;
        while (j <= 5)
        {
            if (j == i || j == (5 + 1 - i))
                cout << "$";
            else
                cout << " ";
            j++;
        }
        cout << endl;
        i++;
    }
    return 0;
}`,
      "out": `$   $
 $ $ 
  $  
 $ $ 
$   $`
    },
    {
      "h": "الحلقة المتداخلة do...while: طباعة 12345 ثم 1234",
      "html": `<p>مثال الملف الرابع: الخارجية بتقلل عدد الأعمدة تدريجيًا، والداخلية بتطبع من 1 إلى القيمة الحالية. لاحظ تصفير <code class='inl'>j = 1</code> <b>داخل</b> الحلقة الخارجية بكل دورة.</p>`,
      "code": `#include <iostream>
using namespace std;
int main()
{
    int i = 5, j;
    do
    {
        j = 1;
        do
        {
            cout << j;
            j++;
        } while (j <= i);
        i--;
        cout << endl;
    } while (i >= 1);
    return 0;
}`,
      "out": `12345
1234
123
12
1`
    },
    {
      "h": "break و continue داخل الحلقات",
      "html": `<p>ملف اللاب السابع يخصص مثالًا للفرق بينهما:</p>
<ul><li><code class='inl'>break</code> بتوقف الحلقة <b>كلها</b> وتنقل التنفيذ لأول سطر بعدها.</li>
<li><code class='inl'>continue</code> بتتخطى <b>الدورة الحالية بس</b> وتروح لدورة جديدة (مع تنفيذ التحديث i++).</li></ul>
<p>في المثال الأول: عند i = 3 بيوقف وبيطبع 1 و2 بس. في الثاني: بيتخطى 3 وبيطبع 1 و2 و4 و5.</p>`,
      "code": `#include <iostream>
using namespace std;
int main()
{
    for (int i = 1; i <= 5; i++)
    {
        if (i == 3) break;
        cout << i << endl;
    }
    cout << endl;
    for (int i = 1; i <= 5; i++)
    {
        if (i == 3) continue;
        cout << i << endl;
    }
    return 0;
}`,
      "out": `1
2

1
2
4
5`
    }
  ],
  "deeper": [
    {
      "h": "break بالحلقات المتداخلة",
      "html": `<code class='inl'>break</code> بيطلع من أقرب حلقة محيطة بس (الداخلية عادة)، والخارجية بتكمل. للخروج من الثنتين استخدم متغير علم (flag) تفحصه الخارجية، أو رتّب الكود بدالة و<code class='inl'>return</code> (لاب 8). وكمان انتبه: عداد الداخلية لازم يتصفّر بكل دورة خارجية — وهو بيصير تلقائيًا لأن تعريف الداخلية داخل جسم الخارجية.`
    }
  ],
  "examples": [
    {
      "t": "مثلث أرقام",
      "b": "كل صف بيطبع أرقامًا من 1 لحد رقم الصف.",
      "code": `#include <iostream>
using namespace std;
int main()
{
    for (int i = 1; i <= 5; i++)
    {
        for (int j = 1; j <= i; j++)
            cout << j;
        cout << endl;
    }
    return 0;
}`,
      "stdin": "",
      "out": `1
12
123
1234
12345`
    },
    {
      "t": "مثلث أرقام مكررة",
      "b": "كل صف بيكرر رقم الصف نفسه.",
      "code": `#include <iostream>
using namespace std;
int main()
{
    for (int i = 1; i <= 5; i++)
    {
        for (int j = 1; j <= i; j++)
            cout << i;
        cout << endl;
    }
    return 0;
}`,
      "stdin": "",
      "out": `1
22
333
4444
55555`
    },
    {
      "t": "مربع نجمي مفرّغ",
      "b": "نجمة إذا الصف أو العمود على الحافة، ومسافة بالداخل. شرط مركب بـ ||.",
      "code": `#include <iostream>
using namespace std;
int main()
{
    int n = 5;
    for (int i = 1; i <= n; i++)
    {
        for (int j = 1; j <= n; j++)
        {
            if (i == 1 || i == n || j == 1 || j == n)
                cout << "*";
            else
                cout << " ";
        }
        cout << endl;
    }
    return 0;
}`,
      "stdin": "",
      "out": `*****
*   *
*   *
*   *
*****`
    },
    {
      "t": "الأعداد الأولية حتى 50",
      "b": "حلقة خارجية للأعداد وداخلية لفحص القواسم — نمط مركب من لاب 5 و7.",
      "code": `#include <iostream>
using namespace std;
int main()
{
    for (int n = 2; n <= 50; n++)
    {
        bool prime = true;
        for (int i = 2; i < n; i++)
            if (n % i == 0) { prime = false; break; }
        if (prime) cout << n << " ";
    }
    cout << endl;
    return 0;
}`,
      "stdin": "",
      "out": "2 3 5 7 11 13 17 19 23 29 31 37 41 43 47"
    }
  ],
  "exercises": [
    {
      "q": "اطبع مثلثًا نجميًا معكوسًا من 5 صفوف: ***** ثم **** وهكذا حتى *.",
      "hint": "الداخلية من 1 لحد n - i + 1.",
      "sol": `#include <iostream>
using namespace std;
int main()
{
    int n = 5;
    for (int i = 1; i <= n; i++)
    {
        for (int j = 1; j <= n - i + 1; j++)
            cout << "*";
        cout << endl;
    }
    return 0;
}`,
      "stdin": "",
      "out": `*****
****
***
**
*`
    },
    {
      "q": "اطبع مثلثًا قائمًا محاذيًا لليمين من 5 صفوف (مسافات قبل النجوم).",
      "hint": "حلقة مسافات بعدد n - i ثم حلقة نجوم بعدد i.",
      "sol": `#include <iostream>
using namespace std;
int main()
{
    int n = 5;
    for (int i = 1; i <= n; i++)
    {
        for (int j = 1; j <= n - i; j++)
            cout << " ";
        for (int j = 1; j <= i; j++)
            cout << "*";
        cout << endl;
    }
    return 0;
}`,
      "stdin": "",
      "out": `    *
   **
  ***
 ****
*****`
    },
    {
      "q": "اطبع جدول ضرب من 1 إلى 10 لكن الصفوف الفردية بس.",
      "hint": "الخارجية i += 2 بدءًا من 1.",
      "sol": `#include <iostream>
using namespace std;
int main()
{
    for (int i = 1; i <= 10; i += 2)
    {
        for (int j = 1; j <= 10; j++)
            cout << i * j << "\\t";
        cout << endl;
    }
    return 0;
}`,
      "stdin": "",
      "out": `1	2	3	4	5	6	7	8	9	10	
3	6	9	12	15	18	21	24	27	30	
5	10	15	20	25	30	35	40	45	50	
7	14	21	28	35	42	49	56	63	70	
9	18	27	36	45	54	63	72	81	90`
    },
    {
      "q": "اطبع معيّنًا (هرمًا ثم هرمًا معكوسًا) ارتفاعه الكلي 7 صفوف.",
      "hint": "هرم 4 صفوف ثم هرم معكوس 3 صفوف بتناقص النجوم 5,3,1.",
      "sol": `#include <iostream>
using namespace std;
int main()
{
    int n = 4;
    for (int i = 1; i <= n; i++)
    {
        for (int j = 1; j <= n - i; j++) cout << " ";
        for (int j = 1; j <= 2 * i - 1; j++) cout << "*";
        cout << endl;
    }
    for (int i = n - 1; i >= 1; i--)
    {
        for (int j = 1; j <= n - i; j++) cout << " ";
        for (int j = 1; j <= 2 * i - 1; j++) cout << "*";
        cout << endl;
    }
    return 0;
}`,
      "stdin": "",
      "out": `   *
  ***
 *****
*******
 *****
  ***
   *`
    }
  ],
  "quiz": [
    {
      "type": "mcq",
      "q": "خارجية 3 دورات وداخلية 4 دورات، كم مرة بيتنفذ جسم الداخلية؟",
      "opts": [
        "7",
        "12",
        "3",
        "4"
      ],
      "a": 1,
      "why": "الداخلية بتكمل كل دوراتها بكل دورة خارجية: 3×4=12."
    },
    {
      "type": "mcq",
      "q": "بمثلث النجوم، حدّ الحلقة الداخلية الصحيح حتى يزيد صف عن صف:",
      "opts": [
        "j <= n دائمًا",
        "j <= i حيث i رقم الصف",
        "j <= 1",
        "i <= j"
      ],
      "a": 1,
      "why": "عدد النجوم بكل صف بيعتمد على رقم الصف i."
    },
    {
      "type": "mcq",
      "q": "break داخل الحلقة الداخلية بيطلع من...",
      "opts": [
        "الحلقتين معًا",
        "الداخلية بس، والخارجية بتكمل",
        "البرنامج كله",
        "ولا حلقة"
      ],
      "a": 1,
      "why": "break بيكسر أقرب حلقة محيطة فيه بس."
    },
    {
      "type": "mcq",
      "q": "وين بينحط cout << endl; بطباعة الأنماط؟",
      "opts": [
        "داخل الداخلية بعد كل نجمة",
        "بنهاية جسم الخارجية بعد ما تخلص الداخلية",
        "قبل الحلقتين",
        "داخل شرط"
      ],
      "a": 1,
      "why": "سطر جديد بعد كل صف كامل، أي بعد انتهاء الداخلية."
    },
    {
      "type": "mcq",
      "q": "شو بيطبع: for(i=1;i<=2;i++) for(j=1;j<=3;j++) cout<<i<<j<<\" \"; ؟",
      "opts": [
        "11 12 13 21 22 23",
        "11 21 12 22 13 23",
        "11 12 21 22",
        "123 123"
      ],
      "a": 0,
      "why": "i ثابتة أثناء دوران j: أولًا i=1 مع j=1..3 ثم i=2."
    },
    {
      "type": "predict",
      "q": "شو بيطبع؟",
      "code": `for (int i = 1; i <= 2; i++) {
    for (int j = 1; j <= i; j++)
        cout << "*";
    cout << endl;
}`,
      "opts": [
        "**\n**",
        "*\n**",
        "*\n*",
        "***"
      ],
      "a": 1,
      "why": "الصف الأول i=1 يطبع نجمة واحدة، والصف الثاني i=2 يطبع نجمتين."
    },
    {
      "type": "fill",
      "q": "أكمل حد الحلقة الداخلية لمثلث نجوم صاعد:",
      "code": `for (int j = 1; j <= ____; j++)
    cout << "*";`,
      "answers": [
        "i"
      ],
      "why": "كل صف i لازم يطبع عدد نجوم يساوي رقم الصف، فالحد هو i."
    },
    {
      "type": "fix",
      "q": "هذا الكود يطبع كل النجوم في سطر واحد. أين النقص؟",
      "code": `for (int i = 1; i <= 3; i++)
{
    for (int j = 1; j <= i; j++)
        cout << "*";
}`,
      "opts": [
        "إضافة cout << endl; بعد الحلقة الداخلية",
        "تغيير j <= i إلى j <= 3",
        "إضافة break بعد cout",
        "حذف الحلقة الداخلية"
      ],
      "a": 0,
      "why": `بعد ما تخلص نجوم كل صف لازم تنزل سطرًا جديدًا، وإلا كل الصفوف بتنطبع على نفس السطر.`
    }
  ],
  "source": "Lab C++ — Nested Loop (Lab 6 داخليًا = Lab 7 في موقع الجامعة)"
});
