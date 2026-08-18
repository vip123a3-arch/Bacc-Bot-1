"use client";

import { useState } from "react";
import { Camera, Loader2, Sparkles, Upload } from "lucide-react";

export default function SolverPage() {
  const [preview, setPreview] = useState<string | null>(null);
  const [file, setFile] = useState<{ base64: string; mimeType: string } | null>(null);
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState("");

  const handleFile = (f: File) => {
    setPreview(URL.createObjectURL(f));
    const reader = new FileReader();
    reader.onload = () => {
      const base64 = (reader.result as string).split(",")[1];
      setFile({ base64, mimeType: f.type });
    };
    reader.readAsDataURL(f);
  };

  const solve = async () => {
    if (!file) return;
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const res = await fetch("/api/gemini/solver", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageBase64: file.base64, mimeType: file.mimeType, question }),
      });
      const data = await res.json();
      if (!res.ok) setError(data.error || "حصل خطأ");
      else setResult(data.result);
    } catch {
      setError("حصل خطأ في الاتصال بالسيرفر");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-in space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-extrabold">محلل الصور والمسائل 📸</h1>
        <p className="text-slate-400 mt-1">ارفع صورة الواجب أو المسألة وهنحللها ونحلها خطوة بخطوة</p>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <div className="card">
          <label className="border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-xl flex flex-col items-center justify-center py-10 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800 transition">
            {preview ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={preview} alt="preview" className="max-h-64 rounded-lg" />
            ) : (
              <>
                <Camera size={36} className="text-slate-300 mb-2" />
                <span className="text-sm text-slate-400">اضغط لرفع صورة الواجب</span>
              </>
            )}
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
            />
          </label>

          <textarea
            className="input mt-4"
            rows={3}
            placeholder="ملاحظة إضافية عن السؤال (اختياري)"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
          />

          <button onClick={solve} disabled={!file || loading} className="btn-primary w-full mt-4">
            {loading ? <Loader2 className="animate-spin" size={18} /> : <Sparkles size={18} />}
            حلّل واحلّ المسألة
          </button>
        </div>

        <div className="card">
          <h3 className="font-bold mb-3 flex items-center gap-2">
            <Upload size={16} /> الحل
          </h3>
          {error && <p className="text-red-500 text-sm font-semibold">{error}</p>}
          {result ? (
            <div className="whitespace-pre-wrap leading-relaxed text-sm animate-fade-in">{result}</div>
          ) : (
            !error && <p className="text-slate-400 text-sm">هيظهر هنا الحل بعد رفع الصورة</p>
          )}
        </div>
      </div>
    </div>
  );
}
