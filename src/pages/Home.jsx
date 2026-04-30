import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

/* ── Data ── */
const features = [
  { icon: "◈", title: "محرّر السيرة",   body: "نماذج احترافية جاهزة مع معاينة لحظية وتصدير PDF بنقرة واحدة.",      color: "text-blue-400",   bg: "bg-blue-500/10 border-blue-500/20" },
  { icon: "◎", title: "تحليل ATS",       body: "درجة فورية، كلمات مفقودة، وخطوات تحسين مباشرة لأنظمة التوظيف.",   color: "text-violet-400", bg: "bg-violet-500/10 border-violet-500/20" },
  { icon: "⇄", title: "مطابقة الوظائف", body: "قارن سيرتك بأي إعلان وظيفي واحصل على نسبة تطابق دقيقة.",          color: "text-cyan-400",   bg: "bg-cyan-500/10 border-cyan-500/20" },
  { icon: "⬡", title: "تطبيق بنقرة",    body: "أرسل طلبك مباشرة بعد المطابقة دون مغادرة المنصة.",                 color: "text-emerald-400",bg: "bg-emerald-500/10 border-emerald-500/20" },
  { icon: "✦", title: "قيمة السيرة",     body: "احصل على تقييم شامل لسيرتك مقارنةً بمعايير السوق الحالية.",        color: "text-amber-400",  bg: "bg-amber-500/10 border-amber-500/20" },
  { icon: "⊞", title: "إنشاء لحظي",      body: "أنشئ سيرة احترافية كاملة من بياناتك في ثوانٍ بالذكاء الاصطناعي.", color: "text-rose-400",   bg: "bg-rose-500/10 border-rose-500/20" },
];

const testimonials = [
  { name: "سارة أحمد",  role: "مطوّرة واجهات", text: "حصلت على وظيفتي الأولى بعد أسبوع من استخدام CV Forge. التحليل كان دقيقاً جداً!", stars: 5, avatar: "س" },
  { name: "خالد محمود", role: "مهندس برمجيات", text: "المنصة وفّرت عليّ ساعات من البحث. مطابقة الوظائف غيّرت طريقة تقديمي تماماً.",   stars: 5, avatar: "خ" },
];

const stats = [
  { v: "٣",     l: "وحدات رئيسية" },
  { v: "ATS",   l: "محرك التحليل" },
  { v: "TF-IDF",l: "خوارزمية المطابقة" },
  { v: "∞",     l: "تحليلات مجانية" },
];

/* ── Reveal hook ── */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll("[data-reveal]");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const el = e.target;
            setTimeout(() => {
              el.classList.remove("opacity-0", "translate-y-6");
              el.classList.add("opacity-100", "translate-y-0");
            }, parseInt(el.getAttribute("data-delay") ?? "0"));
            io.unobserve(el);
          }
        }),
      { threshold: 0.1 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* ── Component ── */
export default function LandingPage() {
  useReveal();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <div dir="rtl" className="min-h-screen bg-[#f8fafc] text-slate-800 overflow-x-hidden">

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@300;400;500;600;700;800&display=swap');
        * { font-family: 'IBM Plex Sans Arabic', system-ui, sans-serif; }
        @keyframes fadeUp  { to { opacity:1; transform:translateY(0); } }
        @keyframes float   { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
        @keyframes ticker  { from{transform:translateX(0)} to{transform:translateX(-50%)} }
        .float  { animation: float 5s ease-in-out infinite; }
        .float2 { animation: float 6s ease-in-out infinite; animation-delay:1s; }
        .ticker-anim { animation: ticker 20s linear infinite; }
        .hero-in   { opacity:0; transform:translateY(24px); animation: fadeUp 0.7s forwards; }
        .hero-in-1 { animation-delay:0.10s; }
        .hero-in-2 { animation-delay:0.25s; }
        .hero-in-3 { animation-delay:0.40s; }
        .hero-in-4 { animation-delay:0.55s; }
        .grad-text { background:linear-gradient(135deg,#3b82f6,#8b5cf6); -webkit-background-clip:text; background-clip:text; color:transparent; }
      `}</style>

      {/* ─── HERO ─── */}
      <section className="relative pt-20 pb-20 px-6 max-w-6xl mx-auto">
        <div aria-hidden className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 right-10 w-72 h-72 rounded-full bg-blue-100/60 blur-3xl" />
          <div className="absolute top-40 left-20 w-56 h-56 rounded-full bg-violet-100/60 blur-3xl" />
        </div>

        <div className="relative grid lg:grid-cols-[1fr_auto] gap-12 items-center">
          <div className="max-w-xl">
            <div className="hero-in hero-in-1 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/60 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
              <span className="text-xs font-semibold text-blue-600">منصة سيرة ذاتية بالذكاء الاصطناعي</span>
            </div>

            <h1 className="hero-in hero-in-2 text-[clamp(2.4rem,5.5vw,4rem)] font-extrabold leading-[1.1] tracking-tight mb-5">
              حصّل على وظيفة أحلامك
              <span className="block grad-text">بشكل أسرع.</span>
            </h1>

            <p className="hero-in hero-in-3 text-base text-slate-500 leading-relaxed max-w-md mb-8">
              أنشئ سيرتك الاحترافية، حلّلها بنظام ATS، وقارنها بإعلان الوظيفة — كل ذلك في واجهة واحدة.
            </p>

            <div className="hero-in hero-in-4 flex flex-wrap gap-3">
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-500 hover:bg-blue-600 text-white font-semibold text-sm transition-all no-underline shadow-[0_4px_20px_rgba(59,130,246,0.4)] hover:shadow-[0_8px_28px_rgba(59,130,246,0.5)] hover:-translate-y-0.5"
              >
                ابدأ مجاناً
              </Link>
            </div>
          </div>

          <div className="relative hidden lg:block" style={{ animation: "fadeUp 0.8s 0.45s both" }}>
            <div className="w-80 bg-white rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.12)] border border-slate-100 p-5 float">
               {/* Visual Hero content here */}
               <div className="flex items-center gap-3 mb-4 pb-4 border-b border-slate-100">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-violet-400 flex items-center justify-center text-white font-bold text-sm">أ</div>
                <div>
                  <p className="text-sm font-semibold text-slate-800">أحمد الشريف</p>
                  <p className="text-xs text-slate-400">مطوّر Full Stack</p>
                </div>
              </div>
              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-4xl font-black text-slate-800 tabular-nums">86</span>
                <span className="text-slate-400 text-sm">/100</span>
              </div>
              <p className="text-[11px] text-slate-400 mb-4">درجة التوافق ATS</p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FEATURES ─── */}
      <section id="features" className="max-w-6xl mx-auto px-6 py-24">
        <div data-reveal data-delay="0" className="text-center mb-16 opacity-0 translate-y-6 transition-all duration-700">
          <h2 className="text-3xl font-extrabold tracking-tight mb-3">لماذا CV Forge؟</h2>
          <p className="text-slate-500 max-w-md mx-auto">كل ما تحتاجه لتجربة متكاملة في البناء والتحليل.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((f, i) => (
            <div key={f.title} data-reveal data-delay={String(i * 80)} className="group bg-white rounded-2xl border border-slate-100 p-6 hover:shadow-lg transition-all opacity-0 translate-y-6">
              <div className={`inline-flex items-center justify-center w-10 h-10 rounded-xl border text-lg mb-5 ${f.bg} ${f.color}`}>
                {f.icon}
              </div>
              <h3 className="text-base font-bold mb-2 text-slate-800">{f.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{f.body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
