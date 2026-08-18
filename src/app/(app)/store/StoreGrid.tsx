"use client";

import { useState } from "react";
import { ShoppingCart, Package, Loader2, CheckCircle2 } from "lucide-react";

export default function StoreGrid({
  items,
  bundles,
  isAdmin,
}: {
  items: Record<string, { price: number; label: string }>;
  bundles: Record<string, { price: number; label: string }>;
  isAdmin: boolean;
}) {
  const [loading, setLoading] = useState<string | null>(null);
  const [msg, setMsg] = useState("");

  const buy = async (kind: "item" | "bundle", key: string) => {
    setLoading(key);
    setMsg("");
    const res = await fetch("/api/store/purchase", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind, key }),
    });
    const data = await res.json();
    setLoading(null);
    setMsg(res.ok ? "تم الشراء بنجاح 🎉" : data.error || "حصل خطأ");
  };

  return (
    <div className="space-y-8">
      {msg && (
        <div className="badge">
          <CheckCircle2 size={14} /> {msg}
        </div>
      )}

      <section>
        <h2 className="font-extrabold text-lg mb-3 flex items-center gap-2">
          <ShoppingCart size={18} /> منتجات المتجر
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Object.entries(items).map(([key, item]) => (
            <div key={key} className="card flex flex-col justify-between">
              <div>
                <h3 className="font-bold mb-1">{item.label}</h3>
                <p className="text-amber-500 font-extrabold mb-4">⭐ {item.price} نقطة</p>
              </div>
              <button
                onClick={() => buy("item", key)}
                disabled={loading === key}
                className="btn-secondary text-sm"
              >
                {loading === key ? <Loader2 className="animate-spin" size={16} /> : "شراء"}
                {isAdmin && " (مجاني - إدمن)"}
              </button>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="font-extrabold text-lg mb-3 flex items-center gap-2">
          <Package size={18} /> باقات التوفير
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {Object.entries(bundles).map(([key, bundle]) => (
            <div key={key} className="card bg-gradient-to-br from-blue-600 to-emerald-500 text-white border-0 flex flex-col justify-between">
              <div>
                <h3 className="font-bold mb-1">{bundle.label}</h3>
                <p className="font-extrabold mb-4">⭐ {bundle.price} نقطة</p>
              </div>
              <button
                onClick={() => buy("bundle", key)}
                disabled={loading === key}
                className="bg-white text-blue-700 font-bold rounded-xl px-4 py-2 text-sm"
              >
                {loading === key ? <Loader2 className="animate-spin mx-auto" size={16} /> : "اشترِ الباقة"}
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
