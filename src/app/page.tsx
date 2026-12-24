import { T } from "./admin/lang";
import { db } from "@/lib/db";
import ToolGrid from "./ToolGrid";

export const dynamic = "force-dynamic";

const fields = [
  ["الفلك والرصد", "نراقب السماء ونتتبع حركة الأجرام السماوية، من أطوار القمر ومنازل النجوم إلى تحرّي الأهلة وتحديد مواقيت الصلاة، لنحوّل الظواهر الفلكية إلى معرفة يمكن فهمها والاستفادة منها."],
  ["الشمس والطقس الفضائي", "نستكشف نشاط الشمس وما يصاحبه من توهجات وانبعاثات كتلية إكليلية، وندرس تأثيرها على الأرض والأنظمة التقنية، من الاتصالات والملاحة إلى الأقمار الصناعية وشبكات الطاقة."],
  ["التراث الفلكي العربي", "نعود إلى إرث الحضارة العربية في علم الفلك، ونتعرف على أسماء النجوم ومنازل القمر والأنواء والمخطوطات الفلكية، لنربط المعرفة التي تركها الأجداد بالاكتشافات العلمية المعاصرة."],
  ["علوم الفضاء والتقنيات الحديثة", "نتعمق في عالم الأقمار الصناعية والمدارات الفضائية وأنظمة الاستشعار عن بُعد، ونتعرف على التقنيات التي تساعدنا على مراقبة الأرض واستكشاف الفضاء وتطوير حلول للمستقبل."],
  ["الأرض والاستشعار عن بُعد", "من صور الأقمار الصناعية إلى تحليل التغيرات البيئية، نستفيد من البيانات الفضائية لفهم كوكبنا ومراقبة المناخ والموارد الطبيعية والتغيرات التي تحدث على سطح الأرض."],
  ["الفيزياء الفلكية وعلوم الكون", "نطرح الأسئلة الكبرى حول نشأة الكون وتطوره، وندرس النجوم والمجرات والثقوب السوداء والظواهر الكونية التي توسّع حدود فهمنا للفضاء."],
  ["استكشاف الكواكب والأجرام السماوية", "نتعرف على الكواكب والأقمار والكويكبات والمذنبات، ونستكشف عوالم تتجاوز مجموعتنا الشمسية، بحثاً عن إجابات لأسئلة لطالما أثارت فضول الإنسان."],
  ["الفضاء والذكاء الاصطناعي", "نوظّف الذكاء الاصطناعي وتحليل البيانات في دراسة الظواهر الفلكية، ومعالجة الصور الفضائية، واكتشاف الأنماط، وتطوير أدوات بحثية تفتح آفاقاً جديدة أمام علوم الفضاء."],
];

export default async function Home() {
  const tools = await db.tool.findMany({
    where: { published: true },
    orderBy: { createdAt: "desc" },
    select: { slug: true, title: true, summary: true, category: true, imageUrl: true },
  });

  return (
    <main>
      <section className="hero-sky">
        <div className="wrap">
          <div className="hero-text">
            <h1 className="text-4xl md:text-5xl">
              <span className="block">سماءٌ واحدة تجمعنا،</span>
              <span className="block text-[var(--accent)]">وعلمٌ نصنعه معاً</span>
            </h1>
            <p className="my-6 text-lg">
              منصة الأدوات الفلكية للاتحاد العربي لعلوم الفضاء والفلك. نضع بين يديك تطبيقات وحسابات تقرّب السماء إلى الباحث والراصد والمعلّم، وإلى كل من رفع رأسه يوماً وتساءل.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#tools" className="btn">تصفّح الأدوات</a>
              <a href="#about" className="btn-ghost">استكشف المنصة</a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#071020] py-8">
        <img src="/arab-zodiac.svg" alt="الوطن العربي داخل دائرة البروج" className="mx-auto w-full max-w-2xl" />
      </section>

      <section id="about" className="wrap band split">
        <h2 className="title">نحو ريادة علمية عربية في عصر الفضاء والتقنية المتقدمة</h2>
        <div className="space-y-4 text-lg">
          <p>لم تكن السماء غريبة على العرب يوماً. فقد اهتدوا بنجومها في أسفارهم، وضبطوا بها أوقاتهم، وصنعوا الأسطرلاب، وأقاموا المراصد، وتركوا أسماءً عربية ما زالت تتردد في أطالس العالم.</p>
          <p>واليوم يتغير شكل هذا العلم بسرعة، فالبيانات تتدفق من المراصد والأقمار الصناعية، والذكاء الاصطناعي يفتح طرقاً جديدة لقراءتها. ومن هنا جاءت هذه المنصة: مساحة عربية تلتقي فيها المعرفة الفلكية بأدوات العصر.</p>
          <p>نؤمن بأن العلم يكبر حين يُشارَك. لذلك نعمل على أن تكون كل أداة مفهومة قبل أن تكون متقدمة، وأن يجد فيها المبتدئ مدخلاً والمتخصص عوناً.</p>
        </div>
      </section>

      <section id="fields" className="alt band">
        <div className="wrap">
          <h2 className="title">مجالاتنا</h2>
          <div className="fields">
            {fields.map(([title, text]) => (
              <div key={title} className="field">
                <h3 className="mb-2 text-xl">{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="tools" className="wrap band">
        <h2 className="title">الأدوات الفلكية</h2>
        <p>لكل أداة صفحتها الخاصة. ابحث عمّا تحتاجه أو اختر تصنيفاً، ثم ابدأ الاستكشاف.</p>
        <ToolGrid tools={tools} />
      </section>

      <section id="team" className="alt band">
        <div className="wrap">
          <h2 className="title"><T ar="القائمون على العمل" en="Project Team" /></h2>
          <p className="mb-6 text-lg"><T ar="الاتحاد العربي لعلوم الفضاء والفلك: نحو ريادة علمية عربية في عصر الفضاء والتقنية المتقدمة" en="The Arab Union for Astronomy and Space Sciences: Toward Arab Scientific Leadership in the Era of Space and Advanced Technology" /></p>
          <div className="fields">
            <div className="field">
              <h3 className="text-xl"><T ar="الأستاذ الدكتور حميد مجول النعيمي" en="Prof. Dr. Hamid M. K. Al-Naimiy" /></h3>
              <p><T ar="رئيس الاتحاد العربي لعلوم الفضاء والفلك" en="President, Arab Union for Astronomy and Space Sciences" /></p>
            </div>
            <div className="field">
              <h3 className="text-xl"><T ar="الدكتور المهندس عوني الخصاونة" en="Dr. Eng. Awni Al-Khasawneh" /></h3>
              <p><T ar="الأمين العام للاتحاد العربي لعلوم الفضاء والفلك" en="Secretary General, Arab Union for Astronomy and Space Sciences" /></p>
            </div>
            <div className="field">
              <h3 className="text-xl"><T ar="الأستاذ الدكتور مشهور الوردات" en="Prof. Dr. Mashhoor Al-Wardat" /></h3>
              <p><T ar="الاتحاد العربي لعلوم الفضاء والفلك، مجمع الشارقة لعلوم الفلك والفضاء" en="AUASS; Sharjah Academy for Astronomy, Space Sciences and Technology" /></p>
            </div>
            <div className="field">
              <h3 className="text-xl"><T ar="ديان الدويري" en="Diane Dweiri" /></h3>
              <p><T ar="الاتحاد العربي لعلوم الفضاء والفلك" en="AUASS" /></p>
            </div>
            <div className="field">
              <h3 className="text-xl"><T ar="الدكتورة ديالا طنينة" en="Dr. Diala Tanineh" /></h3>
              <p><T ar="الاتحاد العربي لعلوم الفضاء والفلك" en="AUASS" /></p>
            </div>
            <div className="field">
              <h3 className="text-xl"><T ar="المهندس أسامة فتحي" en="Eng. Osama Fathi" /></h3>
              <p><T ar="عضو الاتحاد ورئيس جمعية مصر لعلوم الفلك" en="AUASS Member; President, Egypt Astronomy Society" /></p>
            </div>
            <div className="field">
              <h3 className="text-xl"><T ar="الدكتور صالح الشيذاني" en="Dr. Saleh Al Shidhani" /></h3>
              <p><T ar="الاتحاد العربي لعلوم الفضاء والفلك" en="AUASS" /></p>
            </div>
            <div className="field">
              <h3 className="text-xl"><T ar="عمر الباز" en="Omar Al-Baz" /></h3>
              <p><T ar="رئيس اللجنة. فيزيائي ومبرمج" en="Committee Chair. Physicist and programmer" /></p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
