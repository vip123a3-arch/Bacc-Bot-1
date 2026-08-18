"use client";

import { useState } from "react";
import { Subject } from "@/lib/curriculum";
import { ChevronDown, Sparkles, Loader2, BookOpen, ListChecks, Brain } from "lucide-react";
import { SYSTEMS, SystemKey } from "@/lib/systems";

const TABS = [
  { key: "explain", label: "الشرح", icon: BookOpen },
  { key: "exercises", label: "التمارين", icon: ListChecks },
  { key: "mindmap", label: "الخريطة الذهنية", icon: Brain },
];

export default function LessonExplorer({ subject }: { subject: Subject }) {
  const [openUnit, setOpenUnit] = useState<string | null>(subject.units[0]?.id ?? null);
  const [activeLesson, setActiveLesson] = useState<string | null>(null);
  const [activeUnitTitle, setActiveUnitTitle] = useState<string>("");
  const [tab, setTab] = useState("explain");
  const [system, setSystem] = useState<SystemKey>("normal");
  const [style, setStyle] = useState("classic");
  const [loading, setLoading] = useState(false);
  const [content, setContent] = useState<string | null>(null);
  const [error, setError] = useState("");

  const selectLesson = (unitTitle: string, lessonTitle: string) => {
    setActiveUnitTitle(unitTitle);
    setActiveLesson(lessonTitle);
    setContent(null);
    setError("");
    setTab("explain");
  };

  const generate = async () => {
    if (!activeLesson) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/gemini/explain", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subject: subject.name,
          unit: `${activeUnitTitle} - ${activeLesson}`,
          system,
          style,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "حصل خطأ");
      } else {
        setContent(data.note.content);
      }
    } catch {
      setError("حصل خطأ في الاتصال بالسيرفر");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid lg:grid-cols-[340px_1fr] gap-5">
      {/* Accordion */}
      <div className="space-y-2">
        {subject.units.map((unit) => (
          <div key={unit.id} className="card p-0 overflow-hidden">
            <button
              onClick={() => setOpenUnit(openUnit === unit.id ? null : unit.id)}
              className="w-full flex items-center justify-between px-4 py-3 font-bold text-sm text-right"
            >
              {unit.title}
              <ChevronDown
                size={18}
                className={`transition-transform ${openUnit === unit.id ? "rotate-180" : ""}`}
              />
            </button>
            {openUnit === unit.id && (
              <div className="border-t border-slate-100 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800">
                {unit.lessons.map((lesson) => (
                  <button
                    key={lesson.id}
                    onClick={() => selectLesson(unit.title, lesson.title)}
                    className={`w-full text-right px-4 py-2.5 text-sm hover:bg-slate-50 dark:hover:bg-slate-800 transition ${
                      activeLesson === lesson.title ? "text-blue-600 font-bold" : "text-slate-600 dark:text-slate-300"
                    }`}
                  >
                    {lesson.title}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="card">
        {!activeLesson ? (
          <div className="text-center py-16 text-slate-400">
            اختار درس من القائمة عشان تبدأ 👈
          </div>
        ) : (
          <>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <h2 className="font-extrabold text-lg">{activeLesson}</h2>
              <div className="flex flex-wrap gap-2">
                <select
                  value={system}
                  onChange={(e) => {
                    setSystem(e.target.value as SystemKey);
                    setStyle(SYSTEMS[e.target.value as SystemKey].styles[0].key);
                  }}
                  className="input !py-1.5 !w-auto text-sm"
                >
                  {Object.entries(SYSTEMS).map(([key, s]) => (
                    <option key={key} value={key}>{s.label}</option>
                  ))}
                </select>
                <select value={style} onChange={(e) => setStyle(e.target.value)} className="input !py-1.5 !w-auto text-sm">
                  {SYSTEMS[system].styles.map((s) => (
                    <option key={s.key} value={s.key}>{s.label}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex gap-2 mb-4 border-b border-slate-100 dark:border-slate-800">
              {TABS.map((t) => {
                const Icon = t.icon;
                return (
                  <button
                    key={t.key}
                    onClick={() => setTab(t.key)}
                    className={`flex items-center gap-1.5 px-3 py-2 text-sm font-bold border-b-2 transition ${
                      tab === t.key ? "border-blue-600 text-blue-600" : "border-transparent text-slate-400"
                    }`}
                  >
                    <Icon size={15} /> {t.label}
                  </button>
                );
              })}
            </div>

            {!content && !loading && (
              <button onClick={generate} className="btn-primary">
                <Sparkles size={18} /> ولّد الشرح بالذكاء الاصطناعي (10 نقاط)
              </button>
            )}

            {loading && (
              <div className="flex items-center gap-2 text-slate-400 py-10 justify-center">
                <Loader2 className="animate-spin" /> بنجهز المذكرة...
              </div>
            )}

            {error && <p className="text-red-500 text-sm font-semibold mt-2">{error}</p>}

            {content && (
              <div className="whitespace-pre-wrap leading-relaxed text-sm mt-2 animate-fade-in">
                {content}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
