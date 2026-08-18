"use client";

import { useState } from "react";
import { LifeBuoy, X, Loader2 } from "lucide-react";

export default function EmergencyButton({
  subject = "عام",
  lesson = "الدرس الحالي",
  system = "normal",
}: {
  subject?: string;
  lesson?: string;
  system?: string;
}) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const trigger = async () => {
    setOpen(true);
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch("/api/gemini/emergency", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subject, lesson, system }),
      });
      const data = await res.json();
      setResult(data.result || data.error || "حصل خطأ، حاول تاني");
    } catch {
      setResult("حصل خطأ في الاتصال، حاول تاني.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        onClick={trigger}
        className="fixed bottom-6 left-6 z-50 flex items-center gap-2 rounded-full bg-gradient-to-l from-red-500 to-orange-500 text-white font-bold px-5 py-3.5 shadow-lg shadow-red-500/30 hover:scale-105 active:scale-95 transition-all animate-fade-in"
      >
        <LifeBuoy size={20} />
        مش فاهم؟!
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/40 p-4 animate-fade-in">
          <div className="card w-full max-w-lg max-h-[80vh] overflow-y-auto animate-slide-up">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-extrabold text-lg flex items-center gap-2">
                🤗 خطة الإنقاذ جاهزة
              </h3>
              <button onClick={() => setOpen(false)}>
                <X size={20} />
              </button>
            </div>
            {loading ? (
              <div className="flex items-center gap-2 text-slate-500 py-8 justify-center">
                <Loader2 className="animate-spin" /> بنجهزلك شرح أبسط...
              </div>
            ) : (
              <div className="whitespace-pre-wrap leading-relaxed text-sm">{result}</div>
            )}
            <div className="mt-4 badge">🎁 اتضافلك +20 نقطة تشجيعية</div>
          </div>
        </div>
      )}
    </>
  );
}
