import { Link } from "react-router-dom";
import { useAuthStore } from "../lib/store";
import { FileText, Briefcase, ArrowLeft, Sparkles, TrendingUp } from "lucide-react";

export default function Dashboard() {
  const { user } = useAuthStore();
  const firstName = user?.name?.split(" ")[0] ?? "مستخدم";

  const cards = [
    {
      href: "/dashboard/analyzer",
      icon: <FileText className="w-5 h-5" />,
      iconBg: "from-violet-600/30 to-purple-600/10 border-violet-500/20 text-violet-300",
      title: "CV Analyzer",
      titleAr: "محلّل السيرة الذاتية",
      desc: "ارفع ملف PDF وتحصل على درجة ATS، الكلمات المفقودة، وتوصيات فورية لتحسين سيرتك.",
      badge: "ATS Score",
      badgeCls: "bg-violet-500/10 border-violet-500/20 text-violet-400",
    },
    {
      href: "/dashboard/jobs",
      icon: <Briefcase className="w-5 h-5" />,
      iconBg: "from-cyan-600/30 to-teal-600/10 border-cyan-500/20 text-cyan-300",
      title: "Job Matcher",
      titleAr: "مطابق الوظائف",
      desc: "قارن سيرتك بأي إعلان وظيفي واحصل على درجة تطابق مع شرح مفصّل ونصائح للتحسين.",
      badge: "TF-IDF",
      badgeCls: "bg-cyan-500/10 border-cyan-500/20 text-cyan-400",
    },
  ];

  return (
    <div className="animate-fade-in p-6 md:p-10 max-w-[1200px] mx-auto" dir="rtl">
      {/* Header */}
      <div className="mb-10 text-right">
        <div className="flex items-center justify-end gap-2 mb-2">
          <span className="text-xs text-gray-500 font-medium uppercase tracking-widest">لوحة التحكم</span>
          <Sparkles className="w-4 h-4 text-[#a78bff]" />
        </div>
        <h1 className="text-3xl font-bold text-white mb-2">
          مرحباً، {firstName} 👋
        </h1>
        <p className="text-gray-500 text-sm">اختر الأداة التي تريد استخدامها اليوم.</p>
      </div>

      {/* Quick stat strip */}
      <div className="grid grid-cols-3 gap-3 mb-8 rounded-2xl overflow-hidden border border-white/[0.06] bg-white/[0.02]">
        {[
          { icon: <TrendingUp className="w-4 h-4" />, label: "ATS تحليل", val: "جاهز" },
          { icon: <FileText className="w-4 h-4" />, label: "رفع CV", val: "PDF" },
          { icon: <Briefcase className="w-4 h-4" />, label: "مطابقة وظيفة", val: "نص" },
        ].map(s => (
          <div key={s.label} className="flex flex-col items-center py-4 px-3 text-center gap-1">
            <span className="text-gray-600">{s.icon}</span>
            <span className="text-white font-bold text-sm">{s.val}</span>
            <span className="text-gray-600 text-[10px]">{s.label}</span>
          </div>
        ))}
      </div>

      {/* Main cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {cards.map(c => (
          <Link key={c.href} to={c.href} className="group block">
            <div className="h-full rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 transition-all duration-300 hover:border-white/[0.12] hover:bg-white/[0.04] hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(0,0,0,0.4)]">
              <div className="flex items-start justify-between mb-5">
                <div className={`h-11 w-11 rounded-xl border bg-gradient-to-br flex items-center justify-center transition-transform duration-300 group-hover:scale-110 ${c.iconBg}`}>
                  {c.icon}
                </div>
                <div className="flex items-center gap-2">
                  <ArrowLeft className="w-4 h-4 text-gray-700 transition-all duration-200 group-hover:text-gray-400 group-hover:translate-x-0.5" />
                  <span className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${c.badgeCls}`}>{c.badge}</span>
                </div>
              </div>

              <h2 className="text-lg font-bold text-white mb-0.5 text-right">{c.title}</h2>
              <p className="text-xs text-gray-600 mb-3 text-right">{c.titleAr}</p>
              <p className="text-sm text-gray-500 leading-relaxed text-right">{c.desc}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
