import { ShieldCheck, Sparkles, ArrowLeft, CheckCircle2 } from "lucide-react";
import { Link } from "@tanstack/react-router";

export function Hero() {
  return (
    <section className="relative min-h-[85vh] bg-[#0a0a0a] pt-32 pb-20 overflow-hidden flex items-center justify-center">
      
      {/* صورة الخلفية بعد التحسين */}
      <div className="absolute inset-0 z-0">
        <img
          src="/pexels-tommaso-10549875.webp" /* 🔥 1. تغيير الامتداد إلى WebP */
          alt="المجتمع الخليجي"
          fetchPriority="high"                  /* 🔥 2. إعطاء أولوية تحميل قصوى */
          decoding="sync"                       /* 🔥 3. معالجة سريعة متزامنة */
          className="h-full w-full object-cover object-center opacity-60 contrast-110 brightness-90"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/60 to-[#0a0a0a]/75" />
      </div>

      <div className="container-x relative z-10 mx-auto max-w-4xl text-center">
        
        {/* وسم التوثيق المباشر */}
        <div className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#121212]/90 backdrop-blur-md px-4 py-1.5 text-xs font-semibold text-[#d4af37] shadow-sm mb-6">
          <Sparkles className="h-3.5 w-3.5 text-[#d4af37]" />
          <span>منصة توثيق ومتابعة الشكاوى الرسمية</span>
        </div>

        {/* العنوان الرئيسي */}
        <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-tight sm:leading-none drop-shadow-md">
          حماية حقوق المستهلك{" "}
          <span className="gold-gradient-text block mt-2">
            ببساطة، سرعة، ورسمية.
          </span>
        </h1>

        {/* الوصف */}
        <p className="mt-6 text-base sm:text-lg text-gray-200 leading-relaxed max-w-2xl mx-auto font-medium drop-shadow">
          نساعدك في توثيق شكواك ومتابعتها مع الجهات والشركات المعنية بكل حيادية وسرية، لضمان استرداد حقوقك بأقصر وقت.
        </p>

        {/* أزرار الإجراء السريع */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          
          {/* ----- الزر الرئيسي الراقي (تقديم شكوى جديدة) ----- */}
          <Link
            to="/"
            hash="complaint-form"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 rounded-full bg-[#d4af37] hover:bg-[#c5a028] text-black px-9 py-4 text-base font-extrabold shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
          >
            <ShieldCheck className="h-5 w-5 text-black stroke-[2.5]" />
            <span className="tracking-wide">تقديم شكوى جديدة</span>
          </Link>

          {/* الزر الثانوي */}
          <Link
            to="/how-it-works"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-black/40 backdrop-blur-md px-8 py-4 text-sm font-bold text-white hover:bg-black/60 hover:border-[#d4af37] transition-all duration-200"
          >
            <span>كيف تعمل المنصة؟</span>
            <ArrowLeft className="h-4 w-4 text-[#d4af37]" />
          </Link>
        </div>

        {/* مميزات سريعة لزيادة الثقة */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 border-t border-white/20 text-right sm:text-center">
          <div className="flex items-center sm:justify-center gap-2 text-xs font-bold text-white drop-shadow">
            <CheckCircle2 className="h-4 w-4 text-[#d4af37]" />
            <span>توثيق رسمي ومضمون</span>
          </div>
          <div className="flex items-center sm:justify-center gap-2 text-xs font-bold text-white drop-shadow">
            <CheckCircle2 className="h-4 w-4 text-[#d4af37]" />
            <span>سرية تامة لبياناتك</span>
          </div>
          <div className="flex items-center sm:justify-center gap-2 text-xs font-bold text-white drop-shadow">
            <CheckCircle2 className="h-4 w-4 text-[#d4af37]" />
            <span>متابعة مباشرة للشكوى</span>
          </div>
        </div>

      </div>
    </section>
  );
}