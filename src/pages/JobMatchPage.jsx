import { useState } from "react";
import api from "../lib/api";
import { Briefcase, FileText, Send, Sparkles, Loader2 } from "lucide-react";

export default function JobMatchPage() {
  const [cvText, setCvText] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleMatch = async () => {
    if (!cvText || !jobDescription) return;
    setLoading(true);
    try {
      const res = await api.post("/cv/match", { cvText, jobDescription });
      setResult(res.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto" dir="rtl">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-white flex items-center gap-3">
          <Sparkles className="text-cyan-400" /> مطابق الوظائف الذكي
        </h1>
        <p className="text-gray-400 mt-2">قارن سيرتك الذاتية مع أي وصف وظيفي واحصل على نسبة التطابق الدقيقة.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Input Side */}
        <div className="space-y-6">
          <div className="glass-card p-6 rounded-2xl">
            <label className="text-sm font-semibold text-gray-300 mb-3 flex items-center gap-2">
              <FileText size={16} className="text-cyan-400" /> نص السيرة الذاتية
            </label>
            <textarea 
              value={cvText}
              onChange={(e) => setCvText(e.target.value)}
              placeholder="الصق نص سيرتك الذاتية هنا..."
              className="w-full h-48 bg-[#0d0e18] border border-white/5 rounded-xl p-4 text-gray-300 outline-none focus:border-cyan-500/50 transition-all resize-none"
            />
          </div>

          <div className="glass-card p-6 rounded-2xl">
            <label className="text-sm font-semibold text-gray-300 mb-3 flex items-center gap-2">
              <Briefcase size={16} className="text-cyan-400" /> وصف الوظيفة (Job Description)
            </label>
            <textarea 
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="الصق وصف الوظيفة المستهدفة هنا..."
              className="w-full h-48 bg-[#0d0e18] border border-white/5 rounded-xl p-4 text-gray-300 outline-none focus:border-cyan-500/50 transition-all resize-none"
            />
          </div>

          <button 
            onClick={handleMatch}
            disabled={loading || !cvText || !jobDescription}
            className="w-full py-4 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white rounded-2xl font-bold transition-all flex items-center justify-center gap-3 shadow-lg shadow-cyan-900/20"
          >
            {loading ? <Loader2 className="animate-spin" /> : <Send size={18} />}
            {loading ? "جاري المطابقة..." : "تحليل المطابقة"}
          </button>
        </div>

        {/* Results Side */}
        <div className="space-y-6">
          {result ? (
            <div className="animate-fade-in space-y-6">
              <div className="glass-card p-8 rounded-3xl border-b-4 border-cyan-500 text-center">
                <p className="text-gray-400 text-xs uppercase tracking-[0.2em] mb-2">Match Score</p>
                <div className="text-7xl font-black text-white">{result.matchScore}%</div>
                <p className="text-cyan-400 text-sm mt-3 font-medium">
                  {result.matchScore > 70 ? "توافق ممتاز مع الوظيفة!" : "تحتاج لإضافة المزيد من المهارات."}
                </p>
              </div>

              <div className="glass-card p-6 rounded-2xl">
                <h3 className="text-sm font-bold text-white mb-4">كلمات متداخلة (Overlap)</h3>
                <div className="flex flex-wrap gap-2">
                  {result.overlapTerms?.map(term => (
                    <span key={term} className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs rounded-lg">
                      {term}
                    </span>
                  ))}
                </div>
              </div>

              <div className="glass-card p-6 rounded-2xl">
                <h3 className="text-sm font-bold text-white mb-4">كلمات مفقودة من وصف الوظيفة</h3>
                <div className="flex flex-wrap gap-2">
                  {result.missingInCV?.map(term => (
                    <span key={term} className="px-3 py-1 bg-red-500/10 border border-red-500/20 text-red-400 text-xs rounded-lg">
                      {term}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full glass-card rounded-3xl border border-white/5 flex flex-col items-center justify-center p-12 text-center opacity-40">
              <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-6">
                <Sparkles size={40} className="text-gray-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-400">بانتظار البيانات</h3>
              <p className="text-gray-600 mt-2 text-sm">أدخل نص السيرة والوظيفة لبدء المطابقة الذكية.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
