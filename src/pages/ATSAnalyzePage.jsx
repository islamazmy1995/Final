import { useState } from "react";
import api from "../lib/api";
import { Upload, FileText, Zap, CheckCircle, AlertCircle, Loader2 } from "lucide-react";

export default function ATSAnalyzePage() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleUpload = async (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) setFile(selectedFile);
  };

  const analyzeCV = async () => {
    if (!file) return;
    setLoading(true);
    setError("");
    try {
      const formData = new FormData();
      formData.append("cv", file);
      
      // الرفع ثم التحليل
      const uploadRes = await api.post("/cv/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      
      const cvId = uploadRes.data.data.cvId;
      const analyzeRes = await api.post("/cv/analyze", { cvId });
      setResult(analyzeRes.data.data);
    } catch (err) {
      setError("فشل التحليل. تأكد من أن الملف بصيغة PDF.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-5xl mx-auto" dir="rtl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white flex items-center gap-3">
          <Zap className="text-violet-500" /> تحليل ATS الذكي
        </h1>
        <p className="text-gray-400 mt-2">اكتشف مدى توافق سيرتك الذاتية مع أنظمة التوظيف الآلية.</p>
      </div>

      <div className="grid md:grid-cols-[1fr_350px] gap-6">
        <div className="space-y-6">
          {/* Upload Box */}
          <div className="glass-card p-10 rounded-3xl border-2 border-dashed border-white/10 hover:border-violet-500/50 transition-all text-center">
            <input type="file" id="cv-upload" className="hidden" onChange={handleUpload} accept=".pdf" />
            <label htmlFor="cv-upload" className="cursor-pointer">
              <div className="w-16 h-16 bg-violet-500/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Upload className="text-violet-500 w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold text-white">{file ? file.name : "ارفع سيرتك الذاتية"}</h3>
              <p className="text-gray-500 text-sm mt-2">PDF فقط (حد أقصى 5MB)</p>
            </label>
            
            {file && !result && (
              <button 
                onClick={analyzeCV}
                disabled={loading}
                className="mt-6 px-8 py-3 bg-violet-600 hover:bg-violet-700 text-white rounded-xl font-bold transition-all flex items-center gap-2 mx-auto"
              >
                {loading ? <Loader2 className="animate-spin" /> : <Zap size={18} />}
                {loading ? "جاري التحليل..." : "ابدأ التحليل الآن"}
              </button>
            )}
          </div>

          {/* Results Section */}
          {result && (
            <div className="animate-fade-in space-y-6">
              <div className="glass-card p-6 rounded-2xl border border-emerald-500/20">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <CheckCircle className="text-emerald-500" /> توصيات التحسين
                </h3>
                <ul className="space-y-3">
                  {result.suggestions?.map((s, i) => (
                    <li key={i} className="text-gray-300 text-sm flex gap-2">
                      <span className="text-emerald-500">•</span> {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar Stats */}
        <div className="space-y-6">
          {result ? (
            <div className="glass-card p-8 rounded-3xl text-center border-t-4 border-violet-500">
              <p className="text-gray-400 text-sm uppercase tracking-widest mb-2">درجة التوافق</p>
              <div className="text-6xl font-black text-white mb-4">{result.score}%</div>
              <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-l from-violet-500 to-cyan-500 transition-all duration-1000"
                  style={{ width: `${result.score}%` }}
                />
              </div>
            </div>
          ) : (
            <div className="glass-card p-8 rounded-3xl text-center opacity-50">
              <p className="text-gray-500">ارفع ملفاً لرؤية النتائج</p>
            </div>
          )}

          {result?.missingKeywords?.length > 0 && (
            <div className="glass-card p-6 rounded-2xl">
              <h4 className="text-sm font-bold text-white mb-3">الكلمات المفقودة</h4>
              <div className="flex flex-wrap gap-2">
                {result.missingKeywords.map(kw => (
                  <span key={kw} className="px-3 py-1 bg-red-500/10 border border-red-500/20 text-red-400 text-xs rounded-lg">
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
