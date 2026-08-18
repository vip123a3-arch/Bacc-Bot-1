"use client";

import { useState } from "react";
import { SystemKey } from "@/lib/systems";
import { Lock, Check, Loader2 } from "lucide-react";

const FREE_SYSTEM = "normal"; // النظام الأساسي المجاني للجميع

export default function SystemPicker({
  systems,
  currentSystem,
  currentStyle,
  unlockedKeys,
}: {
  systems: Record<string, any>;
  currentSystem: string;
  currentStyle: string;
  unlockedKeys: string[];
}) {
  const [system, setSystem] = useState(currentSystem);
  const [style, setStyle] = useState(currentStyle);
  const [loading, setLoading] = useState<string | null>(null);
  const [msg, setMsg] = useState("");

  const isUnlocked = (sys: string, st: string) =>
    sys === FREE_SYSTEM || unlockedKeys.includes(`${sys}:${st}`);

  const unlockStyle = async (sys: string, st: string) => {
    setLoading(`${sys}:${st}`);
    setMsg("");
    const res = await fetch("/api/store/purchase", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind: "style", key: st, system: sys, style: st }),
    });
    const data = await res.json();
    setLoading(null);
    if (!res.ok) {
      setMsg(data.error || "حصل خطأ");
    } else {
      setMsg("تم فتح الأسلوب بنجاح 🎉");
      window.location.reload();
    }
  };

  return (
    <div className="grid md:grid-cols-2 gap-4">
      {Object.entries(systems).map(([key, sys]: any) => (
        <div
          key={key}
          className={`card cursor-pointer ${system === key ? "ring-2 ring-blue-500" : ""}`}
          onClick={() => setSystem(key)}
        >
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-extrabold">{sys.label}</h3>
            {system === key && <Check className="text-blue-600" size={18} />}
          </div>
          <p className="text-sm text-slate-400 mb-1">👤 {sys.persona} · 🗣️ {sys.tone}</p>
          <p className="text-sm text-slate-400 mb-3">⏱️ {sys.sessionLength} · "{sys.catchphrase}"</p>

          <div className="flex flex-wrap gap-2">
            {sys.styles.map((s: any) => {
              const unlocked = isUnlocked(key, s.key);
              const isLoadingThis = loading === `${key}:${s.key}`;
              return (
                <button
                  key={s.key}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (unlocked) {
                      setSystem(key);
                      setStyle(s.key);
                    } else {
                      unlockStyle(key, s.key);
                    }
                  }}
                  className={`text-xs font-bold px-3 py-1.5 rounded-full border flex items-center gap-1 transition ${
                    system === key && style === s.key
                      ? "bg-blue-600 text-white border-blue-600"
                      : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
                  }`}
                >
                  {isLoadingThis ? (
                    <Loader2 size={12} className="animate-spin" />
                  ) : !unlocked ? (
                    <Lock size={12} />
                  ) : null}
                  {s.label}
                </button>
              );
            })}
          </div>
        </div>
      ))}

      {msg && <div className="md:col-span-2 badge">{msg}</div>}
    </div>
  );
}
