import { useState } from "react";
import api from "../lib/api";
import { UploadCloud, FileText, Loader2, CheckCircle2, AlertCircle, TrendingUp, Zap } from "lucide-react";

export default function Analyzer() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<any>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) setFile(e.target.files[0]);
  };

  const handleAnalyze = async () => {
    if (!file) return;
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const formData = new FormData();
      formData.append("cv", file);
      const uploadRes = await api.post("/cv/upload", formData, { headers: { "Content-Type": "multipart/form-data" } });
      const cvId = uploadRes.data.data.cvId;
      const analyzeRes = await api.post("/cv/analyze", { cvId });
      setResult(analyzeRes.data.data);
    } catch (err: any) {
      setError(err.response?.data?.data?.message || "حدث خطأ أثناء التحليل.");
    } finally {
      setLoading(false);
    }
  };

  const scoreColor = (s: number) =>
    s >= 80 ? "text-emerald-400" : s >= 60 ? "text-yellow-400" : "text-red-400";
  const scoreBg = (s: number) =>
    s >= 80 ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
    : s >= 60 ? "bg-yellow-500/10 border-yellow-500/20 text-yellow-400"
    : "bg-red-500/10 border-red-500/20 text-red-400";
  const scoreLabel = (s: number) =>
    s >= 80 ? "ممتاز" : s >= 60 ? "يحتاج تحسين" : "ضعيف";

  return (
    <div className="animate-fade-in pb-16 max-w-[1200px] mx-auto p-6 md:p-10" dir="rtl">
      {/* Header */}
      <div className="mb-8 text-right">
        <div className="flex items-center justify-end gap-2 mb-2">
          <span className="text-xs text-gray-500 font-medium uppercase tracking-widest">أداة تحليل</span>
          <Zap className="w-4 h-4 text-violet-400" />
        </div>
        <h1 className="text-2xl font-bold text-white mb-1.5">CV Analyzer</h1>
        <p className="text-sm text-gray-500">ارفع سيرتك الذاتية بصيغة PDF للحصول على تقييم ATS فوري.</p>
      </div>

      {/* Upload card */}
      <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 mb-6">
        <label className="block cursor-pointer">
          <div className={`flex flex-col items-center justify-center rounded-xl border-2 border-dashed p-10 transition-all duration-200
            ${file ? "border-[#6c47ff]/40 bg-[#6c47ff]/5" : "border-white/[0.08] bg-white/[0.02] hover:border-white/[0.15] hover:bg-white/[0.04]"}`}>
            {file ? (
              <>
                <FileText className="w-10 h-10 text-[#a78bff] mb-3" />
                <p className="font-medium text-white text-sm">{file.name}</p>
                <p className="text-xs text-gray-500 mt-1">{(file.size / 1024).toFixed(1)} KB</p>
                <span className="mt-3 text-xs text-[#a78bff] border border-[#6c47ff]/30 bg-[#6c47ff]/10 rounded-full px-3 py-1">تغيير الملف</span>
              </>
            ) : (
              <>
                <UploadCloud className="w-10 h-10 text-gray-600 mb-3" />
                <p className="font-medium text-gray-300 text-sm mb-1">اسحب الملف هنا أو اضغط للاختيار</p>
                <p className="text-xs text-gray-600">PDF فقط — الحجم الأقصى 5MB</p>
              </>
            )}
            <input type="file" accept="application/pdf" className="hidden" onChange={handleFileChange} />
          </div>
        </label>

        <div className="mt-5 flex justify-start">
          <button
            onClick={handleAnalyze}
            disabled={!file || loading}
            className="flex items-center gap-2 rounded-xl px-7 py-3 text-sm font-semibold text-white transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed hover:-translate-y-0.5"
            style={{ background: "linear-gradient(135deg,#6c47ff,#3b82f6)", boxShadow: file ? "0 8px 30px rgba(108,71,255,0.35)" : "none" }}
          >
            {loading ? <><Loader2 className="w-4 h-4 animate-spin" />جاري التحليل...</> : <><TrendingUp className="w-4 h-4" />تشغيل التحليل</>}
          </button>
        </div>

        {error && (
          <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-right">
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
            <p className="text-xs text-red-300">{error}</p>
          </div>
        )}
      </div>

      {/* Results */}
      {result && (
        <div className="space-y-5 animate-fade-in text-right">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 flex flex-col items-center justify-center text-center relative overflow-hidden">
              <p className="text-xs text-gray-600 uppercase tracking-widest mb-3 font-medium">ATS Score</p>
              <div className={`text-6xl font-black mb-3 ${scoreColor(result.score)}`}>{result.score}</div>
              <span className={`rounded-full border px-3 py-1 text-[10px] font-bold ${scoreBg(result.score)}`}>
                {scoreLabel(result.score)}
              </span>
            </div>

            <div className="md:col-span-2 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6">
              <h3 className="text-sm font-semibold text-white mb-4 flex items-center justify-end gap-2">
                الكلمات المفقودة <AlertCircle className="w-4 h-4 text-gray-600" />
              </h3>
              {result.missingKeywords?.length > 0 ? (
                <div className="flex flex-wrap justify-end gap-2">
                  {result.missingKeywords.map((kw: string, i: number) => (
                    <span key={i} className="rounded-lg border border-red-500/20 bg-red-500/[0.08] px-3 py-1.5 text-xs text-red-300 font-medium">{kw}</span>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-gray-500 flex items-center justify-end gap-2">لا توجد كلمات مفقودة رئيسية! <CheckCircle2 className="w-4 h-4 text-emerald-500" /></p>
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6">
            <h3 className="text-sm font-semibold text-white mb-5 flex items-center justify-end gap-2">
              توصيات التحسين <CheckCircle2 className="w-4 h-4 text-gray-600" />
            </h3>
            <ul className="space-y-3">
              {result.suggestions?.map((sug: string, i: number) => (
                <li key={i} className="flex gap-3 items-start justify-end text-right">
                  <span className="text-sm text-gray-400 leading-relaxed pt-0.5">{sug}</span>
                  <span className="h-6 w-6 rounded-full border border-white/[0.08] bg-white/[0.04] flex items-center justify-center shrink-0 text-[10px] font-bold text-gray-400 mt-0.5">{i + 1}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
