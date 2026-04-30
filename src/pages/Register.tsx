import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../lib/api";
import { useAuthStore } from "../lib/store";
import { ArrowLeft, Loader2, Mail, Lock, User } from "lucide-react";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const login = useAuthStore((s) => s.login);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(""); setLoading(true);
    try {
      const res = await api.post("/auth/register", { name, email, password });
      const d = res.data.data;
      login({ _id: d._id, name: d.name, email: d.email }, d.token);
      navigate("/dashboard");
    } catch (err: any) {
      setError(err.response?.data?.data?.message || "فشل إنشاء الحساب، حاول مجدداً");
    } finally { setLoading(false); }
  };

  const inputCls = "w-full rounded-xl border border-white/10 bg-[#13141f] px-4 py-3 pl-10 text-sm text-white placeholder-gray-600 outline-none transition-colors focus:border-[#6c47ff]/70 focus:bg-[#15162a]";

  return (
    <div className="min-h-screen bg-[#07080f] flex items-center justify-center px-4 relative overflow-hidden">
      <div aria-hidden className="pointer-events-none fixed inset-0 z-0"
        style={{ background: "radial-gradient(600px 500px at 50% 30%, rgba(108,71,255,0.15) 0%, transparent 70%)" }} />

      <div className="relative z-10 w-full max-w-[400px]" dir="rtl">
        <Link to="/" className="flex items-center justify-center gap-2.5 mb-10">
          <span className="h-9 w-9 rounded-xl flex items-center justify-center text-sm font-black text-white"
            style={{ background: "linear-gradient(135deg,#6c47ff,#3dd6c6)" }}>C</span>
          <span className="text-xl font-bold text-white">CV Forge</span>
        </Link>

        <div className="rounded-2xl border border-white/10 bg-[#0c0d15] p-8 shadow-[0_30px_80px_rgba(0,0,0,0.6)]">
          <div className="text-center mb-7">
            <h1 className="text-2xl font-bold text-white mb-1.5">إنشاء حساب جديد</h1>
            <p className="text-sm text-gray-500">ابدأ رحلتك المهنية مع CV Forge</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-gray-400 mb-1.5 text-right">الاسم الكامل</label>
              <div className="relative">
                <input type="text" required value={name} onChange={(e) => setName(e.target.value)}
                  placeholder="اسمك الكامل" className={inputCls} />
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-600 pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-400 mb-1.5 text-right">البريد الإلكتروني</label>
              <div className="relative">
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com" dir="ltr" className={inputCls} />
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-600 pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-400 mb-1.5 text-right">كلمة المرور</label>
              <div className="relative">
                <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••" dir="ltr" className={inputCls} />
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-600 pointer-events-none" />
              </div>
            </div>

            {error && (
              <div className="rounded-xl border border-red-500/25 bg-red-500/10 px-4 py-3 text-xs text-red-400 text-right">{error}</div>
            )}

            <button type="submit" disabled={loading}
              className="mt-1 w-full flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold text-white disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:brightness-110 active:scale-[0.98]"
              style={{ background: "linear-gradient(135deg,#6c47ff,#3b82f6)", boxShadow: "0 8px 24px rgba(108,71,255,0.4)" }}>
              {loading
                ? <><Loader2 className="w-4 h-4 animate-spin" />جاري الإنشاء...</>
                : <>إنشاء الحساب <ArrowLeft className="w-4 h-4" /></>}
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-gray-600">
            لديك حساب؟{" "}
            <Link to="/login" className="text-[#a78bff] hover:text-white transition-colors font-medium">تسجيل الدخول</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
