import { useState } from "react";
import { Plus, Trash2, Download, Save, Eye } from "lucide-react";

export default function CVEditorPage() {
  const [personalInfo, setPersonalInfo] = useState({ name: "", email: "", phone: "", summary: "" });
  const [experiences, setExperiences] = useState([{ company: "", role: "", duration: "", description: "" }]);

  const addExperience = () => {
    setExperiences([...experiences, { company: "", role: "", duration: "", description: "" }]);
  };

  const removeExperience = (index) => {
    setExperiences(experiences.filter((_, i) => i !== index));
  };

  return (
    <div className="p-6 max-w-7xl mx-auto grid lg:grid-cols-2 gap-8" dir="rtl">
      {/* Editor Side */}
      <div className="space-y-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold text-white">محرّر السيرة الذاتية</h1>
          <div className="flex gap-2">
            <button className="p-2 bg-white/5 hover:bg-white/10 rounded-lg text-gray-400 transition-all">
              <Save size={20} />
            </button>
            <button className="p-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-white transition-all">
              <Download size={20} />
            </button>
          </div>
        </div>

        {/* Personal Info */}
        <div className="glass-card p-6 rounded-2xl space-y-4">
          <h2 className="text-lg font-bold text-white border-b border-white/5 pb-2 mb-4">المعلومات الشخصية</h2>
          <div className="grid grid-cols-2 gap-4">
            <input 
              type="text" placeholder="الاسم الكامل" 
              className="bg-[#0d0e18] border border-white/5 rounded-xl p-3 text-white outline-none focus:border-blue-500/50 transition-all"
            />
            <input 
              type="email" placeholder="البريد الإلكتروني" 
              className="bg-[#0d0e18] border border-white/5 rounded-xl p-3 text-white outline-none focus:border-blue-500/50 transition-all"
            />
          </div>
          <textarea 
            placeholder="ملخص احترافي..."
            className="w-full bg-[#0d0e18] border border-white/5 rounded-xl p-4 text-white outline-none focus:border-blue-500/50 transition-all h-24 resize-none"
          />
        </div>

        {/* Experience Section */}
        <div className="glass-card p-6 rounded-2xl space-y-4">
          <div className="flex items-center justify-between border-b border-white/5 pb-2 mb-4">
            <h2 className="text-lg font-bold text-white">الخبرات العملية</h2>
            <button onClick={addExperience} className="p-1.5 bg-blue-600/20 text-blue-400 rounded-lg hover:bg-blue-600/30 transition-all">
              <Plus size={18} />
            </button>
          </div>

          {experiences.map((exp, index) => (
            <div key={index} className="p-4 bg-white/5 rounded-xl space-y-3 relative group">
              <button 
                onClick={() => removeExperience(index)}
                className="absolute left-2 top-2 text-gray-600 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"
              >
                <Trash2 size={16} />
              </button>
              <div className="grid grid-cols-2 gap-3">
                <input type="text" placeholder="الشركة" className="bg-[#0d0e18] border border-white/5 rounded-lg p-2 text-sm text-white" />
                <input type="text" placeholder="المسمى الوظيفي" className="bg-[#0d0e18] border border-white/5 rounded-lg p-2 text-sm text-white" />
              </div>
              <input type="text" placeholder="الفترة (مثلاً: 2022 - الآن)" className="w-full bg-[#0d0e18] border border-white/5 rounded-lg p-2 text-sm text-white" />
            </div>
          ))}
        </div>
      </div>

      {/* Preview Side */}
      <div className="sticky top-24 h-[calc(100vh-120px)] bg-white rounded-2xl shadow-2xl overflow-hidden hidden lg:block">
        <div className="bg-gray-100 p-4 border-b flex justify-between items-center">
          <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">المعاينة المباشرة</span>
          <Eye size={16} className="text-gray-400" />
        </div>
        <div className="p-12 text-gray-800">
           {/* هنا سيتم عرض قالب السيرة الذاتية */}
           <div className="border-b-2 border-gray-900 pb-6 mb-8">
              <h1 className="text-4xl font-black mb-2">اسمك هنا</h1>
              <p className="text-gray-500">البريد الإلكتروني • رقم الهاتف</p>
           </div>
           <div className="space-y-6">
              <section>
                <h3 className="text-lg font-bold uppercase border-b mb-3">الخبرات</h3>
                <div className="text-gray-400 italic">أضف خبراتك لتراها هنا...</div>
              </section>
           </div>
        </div>
      </div>
    </div>
  );
}
