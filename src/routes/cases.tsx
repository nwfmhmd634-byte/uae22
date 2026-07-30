import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  ArrowLeft, 
  Building2, 
  ShoppingBag, 
  Globe, 
  Smartphone,
  Sparkles,
  BadgeCheck,
  MapPin,
  Car,
  Wrench,
  TrendingUp,
  Users
} from "lucide-react";

export const Route = createFileRoute("/cases")({
  component: SuccessCasesPage,
});

const casesData = [
  {
    id: "CASE-8921",
    category: "تجارة إلكترونية",
    icon: ShoppingBag,
    title: "استرجاع ٤,٥٠٠ درهم لطلبية مفقودة وتجاوز مهلة التسليم",
    summary: "تعثر استلام طلبية أجهزة منزلية بقيمة ٤,٥٠٠ درهم لأكثر من ٤٥ يوماً، مع اكتفاء منصة الشراء بالردود الآلية وتأجيل موعد التسليم دون تقديم رقم تتبع حقيقي.",
    outcome: "تم التواصل المباشر مع القسم القانوني للمتجر، وإلزامهم بفتح تحقيق عاجل مع شركة الشحن. تم إغلاق الملف بإلغاء الطلب وإعادة المبلغ كاملاً للحساب البنكي للعميل مع تقديم قسيمة تعويضية.",
    duration: "٤٨ ساعة",
    emirate: "دبي",
    date: "قبل أسبوعين",
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "CASE-7410",
    category: "عقارات وتأجير",
    icon: Building2,
    title: "إلزام المؤجر بإصلاح نظام التكييف المركزي وتعويض الأضرار",
    summary: "تعطل التكييف المركزي في شقة سكنية وسط موجة الحر، ومماطلة إدارة العقار في الصيانة لأكثر من أسبوع بذرائع واهية رغم وجود بند صريح في العقد يلقي كامل التكلفة على المالك.",
    outcome: "تم إرسال إخطار رسمي موثق بحالة العقار مدعم بتقارير درجات الحرارة. استجابت الشركة فوراً واستبدلت وحدة الضغط (Compressor) بالكامل في نفس اليوم مع خصم أيام التعطل من الإيجار.",
    duration: "٣ أيام",
    emirate: "أبوظبي",
    date: "قبل شهر",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "CASE-9102",
    category: "خدمات وإلكترونيات",
    icon: Smartphone,
    title: "إلغاء تهمة 'سوء الاستخدام' واستبدال هاتف ذكي بجهاز جديد",
    summary: "رفض مركز الصيانة المعتمد استبدال شاشة هاتف ذكي بها خلل مصنعي (خطوط ملونة)، وادعاء تعرض الهاتف لسقوط أو سوء استخدام لإسقاط الضمان عن العميل.",
    outcome: "تمت المطالبة بإعادة تقييم الجهاز عبر خبير تقني محايد معتمد. أثبت الفحص سلامة الهيكل الخارجي وعدم وجود أي صدمات، وأُلزم الوكيل بتسليم العميل جهازاً جديداً كلياً بتغليف المصنع.",
    duration: "٥ أيام",
    emirate: "الشارقة",
    date: "قبل ٣ أسابيع",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "CASE-6531",
    category: "اتصالات وخدمات رقمية",
    icon: Globe,
    title: "تسوية فاتورة اتصالات وإلغاء رسوم خدمات مضافة بدون موافقة",
    summary: "تفاجأ العميل باقتطاع رسوم إضافية بقيمة ١,٢٠٠ درهم على فاتورته الشهرية لقاء خدمات قنوات رقمية لم يقم بالاشتراك بها أو تفعيلها من جانبه.",
    outcome: "مراجعة السجلات الرقمية للخط وتأكيد عدم وجود أي رمز تفعيل (OTP) صادق عليه العميل. تم شطب الرسوم بالكامل وإضافة رصيد دائن لصالح العميل في الفواتير القادمة.",
    duration: "٢٤ ساعة",
    emirate: "عجمان",
    date: "قبل أيام",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "CASE-5290",
    category: "سيارات وتأمين",
    icon: Car,
    title: "إلزام معرض سيارات بإصلاح عيب ميكانيكي خفي في سيارة مستعملة",
    summary: "شراء سيارة مستعملة بضمان المعرض، واكتشاف عطل جسيم في ناقل الحركة (الغير) بعد ٤ أيام فقط من الشراء، مع رفض المعرض تحمّل التكلفة بدعوى أن البيع تم على حالته.",
    outcome: "الاستناد إلى قانون حماية المستهلك الشارح للعيوب الخفية غير الموضحة في فحص التسليم. تم التوصل لتسوية ملزمة بتحمل المعرض كامل فاتورة الإصلاح في الوكالة الرسمية بقيمة ٨,٥٠٠ درهم.",
    duration: "٤ أيام",
    emirate: "دبي",
    date: "قبل ٥ أيام",
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "CASE-4118",
    category: "مقاولات وصيانة",
    icon: Wrench,
    title: "استرداد دفعة مقدمة من شركة ديكور لعدم الالتزام بالمخطط",
    summary: "تسليم شركة تصميم داخلي دفعة مقدمة (١٥,٠٠٠ درهم)، لتتوقف الأعمال كلياً بعد هدم أجزاء من الموقع دون التقيد بالجدول الزمني المعتمد في العقد.",
    outcome: "توثيق نسبة الإنجاز الميداني عبر تقرير معاينة حادي الطرف، وتوجيه إنذار رسمي بالفسخ. أثمر التفاوض عن تسليم الموقع فوراً واستعادة ١١,٥٠٠ درهم بعد تسوية الأعمال المنفذة فقط.",
    duration: "٦ أيام",
    emirate: "رأس الخيمة",
    date: "قبل شهرين",
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80",
  },
];

const categories = [
  "الكل", 
  "تجارة إلكترونية", 
  "عقارات وتأجير", 
  "خدمات وإلكترونيات", 
  "اتصالات وخدمات رقمية", 
  "سيارات وتأمين", 
  "مقاولات وصيانة"
];

function SuccessCasesPage() {
  const [selectedCategory, setSelectedCategory] = useState("الكل");

  const filteredCases = selectedCategory === "الكل" 
    ? casesData 
    : casesData.filter(c => c.category === selectedCategory);

  return (
    <div className="relative min-h-screen bg-background pt-28 pb-20">
      {/* خلفية الإضاءة المشتقة من الهوية السيبرانية */}
      <div className="pointer-events-none absolute top-10 right-1/4 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />
      <div className="pointer-events-none absolute top-1/3 left-10 h-80 w-80 rounded-full bg-primary/15 blur-3xl" />

      <div className="container-x relative mx-auto max-w-5xl">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-xs font-semibold text-accent backdrop-blur">
            <Sparkles className="h-3.5 w-3.5" />
            <span>شفافية ونتائج حقيقية</span>
          </div>

          <h1 className="mt-4 text-3xl sm:text-5xl font-black text-foreground tracking-tight">
            حالات تم حلها {" "}
            <span className="bg-gradient-to-l from-accent to-indigo-400 bg-clip-text text-transparent">
              بنجاح.
            </span>
          </h1>

          <p className="mt-4 text-muted-foreground leading-relaxed text-sm sm:text-base">
            استعرض نماذج واقعية وموثقة لشكاوى تمت متابعتها وتوفير حلول عادلة لها بالكامل، مع الحفاظ التام على سرية بيانات الأطراف وخصوصيتهم.
          </p>
        </div>

        {/* شريط الإحصائيات والأرقام المباشرة */}
        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4 p-6 rounded-3xl border border-white/10 bg-surface/40 backdrop-blur-md">
          <div className="text-center border-l border-white/5 last:border-l-0">
            <div className="flex justify-center mb-1 text-accent"><BadgeCheck className="h-5 w-5" /></div>
            <p className="text-xl sm:text-2xl font-black text-foreground">98%</p>
            <p className="text-[11px] text-muted-foreground mt-0.5">نسبة الإغلاق الناجح</p>
          </div>
          <div className="text-center border-l border-white/5 last:border-l-0">
            <div className="flex justify-center mb-1 text-accent"><Clock className="h-5 w-5" /></div>
            <p className="text-xl sm:text-2xl font-black text-foreground">48 ساعة</p>
            <p className="text-[11px] text-muted-foreground mt-0.5">متوسط زمني للحلول</p>
          </div>
          <div className="text-center border-l border-white/5 last:border-l-0">
            <div className="flex justify-center mb-1 text-accent"><TrendingUp className="h-5 w-5" /></div>
            <p className="text-xl sm:text-2xl font-black text-foreground">+٢.٤M درهم</p>
            <p className="text-[11px] text-muted-foreground mt-0.5">أموال ومستحقات مستردة</p>
          </div>
          <div className="text-center">
            <div className="flex justify-center mb-1 text-accent"><Users className="h-5 w-5" /></div>
            <p className="text-xl sm:text-2xl font-black text-foreground">+1,200</p>
            <p className="text-[11px] text-muted-foreground mt-0.5">مستهلك تمت مساعدته</p>
          </div>
        </div>

        {/* التصفية Tabs */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold transition-all ${
                selectedCategory === cat
                  ? "gradient-accent text-background shadow-glow"
                  : "bg-surface/60 border border-white/10 text-muted-foreground hover:bg-surface hover:text-foreground backdrop-blur"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* شبكة الحالات */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-7">
          {filteredCases.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-surface/70 backdrop-blur-xl shadow-elevated transition-all duration-300 hover:border-accent/40 hover:-translate-y-1"
              >
                <div>
                  {/* صورة الكارت المعززة للموثوقية */}
                  <div className="relative h-48 w-full overflow-hidden">
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/40 to-transparent" />
                    
                    {/* شريط معلومات فوق الصورة */}
                    <div className="absolute top-4 right-4 left-4 flex items-center justify-between">
                      <span className="flex items-center gap-1.5 rounded-full bg-background/80 backdrop-blur-md px-3 py-1 text-[11px] font-mono font-bold text-accent border border-accent/30 shadow-soft">
                        <BadgeCheck className="h-3.5 w-3.5 text-accent" />
                        {item.id}
                      </span>
                      <span className="flex items-center gap-1 rounded-full bg-accent/20 backdrop-blur-md px-3 py-1 text-[11px] font-bold text-accent border border-accent/40">
                        <ShieldCheck className="h-3.5 w-3.5" />
                        تسوية موثقة
                      </span>
                    </div>

                    {/* الفئة المحددة على الصورة */}
                    <div className="absolute bottom-3 right-4 flex items-center gap-2">
                      <div className="flex h-8 w-8 items-center justify-center rounded-xl gradient-primary text-white shadow-soft">
                        <Icon className="h-4 w-4" />
                      </div>
                      <span className="text-xs font-bold text-white shadow-sm">{item.category}</span>
                    </div>
                  </div>

                  {/* تفاصيل القصة */}
                  <div className="p-6 pt-3">
                    <h3 className="text-lg font-bold text-foreground group-hover:text-accent transition-colors leading-snug">
                      {item.title}
                    </h3>

                    {/* قسم المشكلة */}
                    <div className="mt-4 rounded-2xl bg-background/60 p-3.5 border border-white/5">
                      <p className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider">المشكلة والشكوى:</p>
                      <p className="mt-1 text-xs sm:text-sm text-foreground/90 leading-relaxed">{item.summary}</p>
                    </div>

                    {/* النتيجة والحل */}
                    <div className="mt-3 rounded-2xl bg-accent/10 p-3.5 border border-accent/20">
                      <p className="text-xs text-accent font-bold flex items-center gap-1.5">
                        <CheckCircle2 className="h-4 w-4 text-accent shrink-0" />
                        النتيجة والتسوية:
                      </p>
                      <p className="mt-1 text-xs sm:text-sm text-foreground/95 leading-relaxed font-medium">{item.outcome}</p>
                    </div>
                  </div>
                </div>

                {/* تذييل الكارت */}
                <div className="mx-6 mb-6 flex items-center justify-between border-t border-white/10 pt-4 text-[11px] text-muted-foreground font-medium">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1 text-foreground/80">
                      <Clock className="h-3.5 w-3.5 text-accent" />
                      استغرقت: <strong className="text-foreground">{item.duration}</strong>
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3 w-3 text-muted-foreground" />
                      {item.emirate}
                    </span>
                  </div>
                  <span className="text-white/50">{item.date}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA السفلي الداكن والمطابق للثيم */}
        <div className="mt-16 rounded-3xl glass p-8 sm:p-10 text-center text-foreground relative overflow-hidden shadow-elevated border border-white/10">
          <div className="pointer-events-none absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-accent/20 blur-2xl" />
          <div className="pointer-events-none absolute -top-10 -right-10 h-40 w-40 rounded-full bg-primary/20 blur-2xl" />

          <h2 className="text-2xl sm:text-3xl font-bold">هل لديك مشكلة تحتاج إلى توثيق ومتابعة؟</h2>
          <p className="mt-3 text-sm text-muted-foreground max-w-lg mx-auto leading-relaxed">
            سجّل بيانات شكواك الآن وسيقوم فريقنا بمتابعة الملف بدقة وسرية كاملة حتى الوصول إلى حل مناسب ورسمي.
          </p>
          <div className="mt-7 flex justify-center">
            <Link
              to="/"
              hash="complaint-form"
              className="group inline-flex items-center gap-2 rounded-full gradient-accent px-8 py-3.5 text-sm font-bold text-background transition-all duration-300 hover:shadow-glow hover:-translate-y-0.5"
            >
              <span>تقديم شكوى جديدة</span>
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}