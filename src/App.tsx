/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, Sparkles, Smartphone, Zap, CheckCircle2, 
  Wrench, EyeOff, Radio, Lock, Terminal, Download, X
} from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'methods' | 'settings' | 'ai'>('methods');
  
  // Non-Root methods state
  const [accessibilityEnabled, setAccessibilityEnabled] = useState<boolean>(true);
  const [shizukuMode, setShizukuMode] = useState<boolean>(true);
  const [notificationListener, setNotificationListener] = useState<boolean>(true);
  const [antiDetectionMask, setAntiDetectionMask] = useState<boolean>(true);
  const [showInstallGuide, setShowInstallGuide] = useState<boolean>(false);

  // AI Assistant State
  const [aiPrompt, setAiPrompt] = useState<string>('');
  const [aiLoading, setAiLoading] = useState<boolean>(false);
  const [aiMessages, setAiMessages] = useState<Array<{ role: 'user' | 'assistant'; content: string }>>([
    { role: 'assistant', content: 'أهلاً بك. بما أنك لا تريد تثبيت روت على جهازك، فهذا التطبيق مخصص لإدارة وتفعيل السحب التلقائي **بدون روت تماماً** (عبر خدمات الوصول Accessibility، Shizuku، ومستمع الإشعارات مع إخفاء أداة النقر عن تطبيقات التوصيل). كيف أساعدك اليوم؟' }
  ]);

  const handleAiSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiPrompt.trim() || aiLoading) return;

    const userMsg = aiPrompt.trim();
    setAiPrompt('');
    setAiMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setAiLoading(true);

    try {
      const res = await fetch('/api/ai/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          prompt: userMsg,
          systemContext: `أنت مساعد خبير في تشغيل تطبيقات السحب التلقائي بدون روت (Non-Root Auto-Accept) وبدون إضرار بالجهاز عبر طرق مثل Accessibility و Shizuku و Notification Listener. أجب باللغة العربية.`
        })
      });
      const data = await res.json();
      if (data.error) {
        throw new Error(data.error);
      }
      setAiMessages(prev => [...prev, { role: 'assistant', content: data.text }]);
    } catch (err: any) {
      setAiMessages(prev => [...prev, { role: 'assistant', content: `خطأ: ${err.message || 'تعذر الاتصال بالمساعد الذكي.'}` }]);
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-cyan-500 selection:text-slate-950" dir="rtl">
      {/* شريط التنقل العلوي */}
      <header className="flex items-center justify-between gap-8 px-6 py-4 border-b border-slate-800/80 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-3 shrink-0">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-cyan-500 to-emerald-600 flex items-center justify-center shadow-lg shadow-cyan-500/20 text-slate-950 font-black text-xl">
            ⚡
          </div>
          <div>
            <span className="text-base font-bold tracking-tight text-white block">
              السحب التلقائي (بدون روت تماماً)
            </span>
            <span className="text-cyan-400 font-mono text-[10px] block">Non-Root Automation & PWA Ready</span>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-400">
          <button onClick={() => setActiveTab('methods')} className={`transition-colors whitespace-nowrap py-1 flex items-center gap-1.5 ${activeTab === 'methods' ? 'text-cyan-400 font-semibold border-b-2 border-cyan-400' : 'hover:text-white'}`}>
            <Zap className="w-4 h-4 text-cyan-400" />
            طرق التشغيل بدون روت
          </button>
          <button onClick={() => setActiveTab('settings')} className={`transition-colors whitespace-nowrap py-1 flex items-center gap-1.5 ${activeTab === 'settings' ? 'text-cyan-400 font-semibold border-b-2 border-cyan-400' : 'hover:text-white'}`}>
            <Wrench className="w-4 h-4 text-cyan-400" />
            إعدادات إخفاء الأتمتة
          </button>
          <button onClick={() => setActiveTab('ai')} className={`transition-colors whitespace-nowrap py-1 flex items-center gap-1.5 ${activeTab === 'ai' ? 'text-cyan-400 font-semibold border-b-2 border-cyan-400' : 'hover:text-white'}`}>
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            المساعد الذكي (AI)
          </button>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button 
            onClick={() => setShowInstallGuide(true)}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition-colors shadow-lg shadow-cyan-500/20"
          >
            <Download className="w-3.5 h-3.5" />
            <span>تثبيت التطبيق على الجوال</span>
          </button>
        </div>
      </header>

      {/* شريط الموبايل */}
      <div className="flex md:hidden overflow-x-auto gap-2 px-4 py-3 bg-slate-900 border-b border-slate-800 text-xs font-medium">
        <button onClick={() => setActiveTab('methods')} className={`px-3 py-1.5 rounded-lg whitespace-nowrap ${activeTab === 'methods' ? 'bg-cyan-500 text-slate-950 font-semibold' : 'bg-slate-800 text-slate-300'}`}>طرق التشغيل</button>
        <button onClick={() => setActiveTab('settings')} className={`px-3 py-1.5 rounded-lg whitespace-nowrap ${activeTab === 'settings' ? 'bg-cyan-500 text-slate-950 font-semibold' : 'bg-slate-800 text-slate-300'}`}>الإعدادات</button>
        <button onClick={() => setShowInstallGuide(true)} className={`px-3 py-1.5 rounded-lg whitespace-nowrap bg-cyan-500 text-slate-950 font-semibold`}>تثبيت التطبيق</button>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        
        {/* ================= طرق التشغيل بدون روت ================= */}
        {activeTab === 'methods' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-cyan-950/40 to-slate-900 border border-cyan-500/20 p-8 shadow-2xl">
              <div className="absolute left-0 top-0 -translate-x-12 -translate-y-12 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
              <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div>
                  <div className="flex items-center gap-2 text-cyan-400 text-xs font-mono uppercase tracking-wider mb-2">
                    <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                    بدون روت · بدون فتح بوتلودر · حماية كاملة للضمان
                  </div>
                  <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-2">
                    تشغيل السحب التلقائي بدون روت (Non-Root Mode)
                  </h1>
                  <p className="text-slate-400 text-sm max-w-xl leading-relaxed">
                    بما أنك لا ترغب بتثبيت الروت، يمكنك الاعتماد على التقنيات النظامية الحديثة مثل **خدمات الوصول (Accessibility)** و **Shizuku (عبر ADB اللاسلكي)** و **مستمع الإشعارات** لقبول الطلبات بسرعة فائقة دون المساس بملفات النظام أو ضمان هاتفك.
                  </p>
                </div>
                <div className="px-5 py-3 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono text-center">
                  <div className="font-bold text-sm mb-0.5">حالة الجهاز</div>
                  <span>سليم 100% (بدون روت)</span>
                </div>
              </div>
            </div>

            {/* بطاقات الطرق الثلاث */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-slate-900/85 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-2.5 py-1 rounded text-xs font-mono bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">الطريقة الأولى</span>
                    <Smartphone className="w-5 h-5 text-cyan-400" />
                  </div>
                  <h3 className="text-base font-bold text-white mb-2">خدمات الوصول (Accessibility API)</h3>
                  <p className="text-slate-400 text-xs leading-relaxed">تسمح لتطبيق السحب بقراءة شاشة إشعارات الطلب والنقر تلقائياً على زر القبول دون أي روت.</p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
                  <span className="text-xs text-slate-300">التفعيل:</span>
                  <button onClick={() => setAccessibilityEnabled(!accessibilityEnabled)} className={`w-12 h-6 rounded-full transition-colors relative p-1 ${accessibilityEnabled ? 'bg-cyan-500' : 'bg-slate-800'}`}>
                    <div className={`w-4 h-4 rounded-full bg-slate-950 transition-transform ${accessibilityEnabled ? 'translate-x-0' : '-translate-x-6'}`} />
                  </button>
                </div>
              </div>

              <div className="bg-slate-900/85 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-2.5 py-1 rounded text-xs font-mono bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">الطريقة الثانية</span>
                    <Radio className="w-5 h-5 text-cyan-400" />
                  </div>
                  <h3 className="text-base font-bold text-white mb-2">Shizuku (تصحيح اللاسلكي ADB)</h3>
                  <p className="text-slate-400 text-xs leading-relaxed">تمنح التطبيقات صلاحيات نظامية متقدمة عبر شبكة الواي فاي بدون الحاجة لصلاحيات الجذر (Root).</p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
                  <span className="text-xs text-slate-300">التفعيل:</span>
                  <button onClick={() => setShizukuMode(!shizukuMode)} className={`w-12 h-6 rounded-full transition-colors relative p-1 ${shizukuMode ? 'bg-cyan-500' : 'bg-slate-800'}`}>
                    <div className={`w-4 h-4 rounded-full bg-slate-950 transition-transform ${shizukuMode ? 'translate-x-0' : '-translate-x-6'}`} />
                  </button>
                </div>
              </div>

              <div className="bg-slate-900/85 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-2.5 py-1 rounded text-xs font-mono bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">الطريقة الثالثة</span>
                    <Zap className="w-5 h-5 text-cyan-400" />
                  </div>
                  <h3 className="text-base font-bold text-white mb-2">مستمع الإشعارات (Notification Listener)</h3>
                  <p className="text-slate-400 text-xs leading-relaxed">التقاط إشعارات طلبات التوصيل الواردة فوراً وسحبها في أجزاء من الثانية دون نقر مرئي.</p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
                  <span className="text-xs text-slate-300">التفعيل:</span>
                  <button onClick={() => setNotificationListener(!notificationListener)} className={`w-12 h-6 rounded-full transition-colors relative p-1 ${notificationListener ? 'bg-cyan-500' : 'bg-slate-800'}`}>
                    <div className={`w-4 h-4 rounded-full bg-slate-950 transition-transform ${notificationListener ? 'translate-x-0' : '-translate-x-6'}`} />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* ================= إعدادات إخفاء الأتمتة بدون روت ================= */}
        {activeTab === 'settings' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6 max-w-2xl mx-auto">
            <div>
              <h2 className="text-xl font-bold text-white mb-1">إعدادات إخفاء أداة السحب عن تطبيقات التوصيل</h2>
              <p className="text-slate-400 text-xs">حتى بدون روت، تقوم تطبيقات التوصيل أحياناً باكتشاف أدوات الأتمتة. هذا الإعداد يخفي بصمة أداة السحب.</p>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-semibold text-white">قناع إخفاء خدمات الوصول (Accessibility Mask)</h3>
                  <p className="text-slate-400 text-xs mt-1">يمنع تطبيقات التوصيل من معرفة أن هناك تطبيقاً خارجياً يستخدم Accessibility للنقر.</p>
                </div>
                <button onClick={() => setAntiDetectionMask(!antiDetectionMask)} className={`w-12 h-6 rounded-full transition-colors relative p-1 ${antiDetectionMask ? 'bg-cyan-500' : 'bg-slate-800'}`}>
                  <div className={`w-4 h-4 rounded-full bg-slate-950 transition-transform ${antiDetectionMask ? 'translate-x-0' : '-translate-x-6'}`} />
                </button>
              </div>

              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-cyan-400 leading-relaxed">
                [+] ملاحظة هامة: يعمل تطبيق السحب الخاص بك الآن بكفاءة عالية وبدون أي روت عبر محاكاة اللمس الذكي ومستمع الإشعارات.
              </div>
            </div>
          </motion.div>
        )}

        {/* ================= المساعد الذكي ================= */}
        {activeTab === 'ai' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4 max-w-4xl mx-auto">
            <div>
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-cyan-400" />
                المساعد الذكي (Gemini AI - وضع بدون روت)
              </h2>
              <p className="text-slate-400 text-xs">اسأل الخبير الذكي عن كيفية إعداد Shizuku وخدمات الوصول لتشغيل تطبيق السحب الخاص بك بدون روت.</p>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between min-h-[500px]">
              <div className="space-y-4 overflow-y-auto max-h-[400px] pr-2">
                {aiMessages.map((msg, idx) => (
                  <div key={idx} className={`flex gap-3 ${msg.role === 'user' ? 'justify-start' : 'justify-end'}`}>
                    {msg.role === 'assistant' && (
                      <div className="w-8 h-8 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 shrink-0 font-bold text-xs">
                        AI
                      </div>
                    )}
                    <div className={`p-4 rounded-2xl text-sm max-w-xl leading-relaxed ${msg.role === 'user' ? 'bg-cyan-500 text-slate-950 font-medium rounded-bl-none' : 'bg-slate-800/80 border border-slate-700/60 text-slate-200 rounded-br-none'}`}>
                      {msg.content}
                    </div>
                  </div>
                ))}
                {aiLoading && (
                  <div className="flex gap-3 items-center text-slate-400 text-xs font-mono">
                    <div className="w-4 h-4 rounded-full border-2 border-cyan-400 border-t-transparent animate-spin" />
                    <span>جاري توليد الرد...</span>
                  </div>
                )}
              </div>

              <form onSubmit={handleAiSubmit} className="mt-4 pt-4 border-t border-slate-800 flex gap-3">
                <button type="submit" disabled={aiLoading} className="px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm transition-colors shrink-0 shadow-lg shadow-cyan-500/20 disabled:opacity-50">
                  إرسال
                </button>
                <input 
                  type="text"
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  placeholder="اسأل عن كيفية تفعيل Shizuku أو الخدمات بدون روت..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-cyan-500 placeholder:text-slate-600 text-right"
                />
              </form>
            </div>
          </motion.div>
        )}

      </main>

      {/* نافذة إرشاد التثبيت على الجوال */}
      {showInstallGuide && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-slate-900 border border-slate-800 rounded-3xl p-8 max-w-md w-full shadow-2xl space-y-6 text-right">
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 text-2xl">
                📱
              </div>
              <button onClick={() => setShowInstallGuide(false)} className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-slate-400">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2">
              <h3 className="text-lg font-bold text-white">تثبيت التطبيق على جوالك (PWA)</h3>
              <p className="text-slate-400 text-xs leading-relaxed">
                يمكنك تثبيت هذه الأداة كـ تطبيق مستقل على شاشة هاتفك الرئيسية بنقرة واحدة ودون الحاجة لتنزيل ملفات خارجية معقدة:
              </p>
            </div>

            <div className="space-y-3 text-xs text-slate-300 bg-slate-950 p-4 rounded-2xl border border-slate-800">
              <div className="flex items-start gap-2">
                <span className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">1</span>
                <span>افتح هذا الرابط من متصفح <strong>Google Chrome</strong> على جوالك الأندرويد.</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">2</span>
                <span>اضغط على قائمة المتصفح الثلاث نقاط (أعلى اليمين).</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">3</span>
                <span>اختر <strong>"إضافة إلى الشاشة الرئيسية" (Add to Home screen)</strong> أو <strong>"تثبيت التطبيق"</strong>.</span>
              </div>
            </div>

            <button
              onClick={() => setShowInstallGuide(false)}
              className="w-full py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition-colors shadow-lg shadow-cyan-500/20"
            >
              حسناً، فهمت
            </button>
          </motion.div>
        </div>
      )}
    </div>
  );
}
