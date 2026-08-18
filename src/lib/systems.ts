// بيانات الأنظمة الخمسة وأساليب الإلقاء — ملف آمن للاستخدام من الكلاينت والسيرفر
export type SystemKey = "normal" | "distracted" | "zero" | "genius" | "imagine";

export const SYSTEMS: Record<
  SystemKey,
  {
    label: string;
    persona: string;
    tone: string;
    catchphrase: string;
    sessionLength: string;
    styles: { key: string; label: string }[];
  }
> = {
  normal: {
    label: "الأكاديمي (Normal)",
    persona: "أستاذ جامعي",
    tone: "فصحى",
    catchphrase: "لاحظ أن...",
    sessionLength: "45-60 دقيقة",
    styles: [
      { key: "classic", label: "كلاسيكي" },
      { key: "narrative", label: "قصصي" },
      { key: "dialogue", label: "حواري" },
      { key: "challenge", label: "تحدي" },
    ],
  },
  distracted: {
    label: "المشتت (Distracted)",
    persona: "صديق حماسي",
    tone: "عامية مصرية خفيفة",
    catchphrase: "يلا بينا!",
    sessionLength: "10-15 دقيقة",
    styles: [
      { key: "shock", label: "صاعق 💥" },
      { key: "tiktok", label: "تيك توكي 🎬" },
      { key: "visual", label: "بصري 🎨" },
      { key: "chunked", label: "تقطيعي 🧩" },
    ],
  },
  zero: {
    label: "الصفر المطلق (Zero)",
    persona: "معلم روضة",
    tone: "عامية بسيطة",
    catchphrase: "تعالى معايا",
    sessionLength: "20-25 دقيقة",
    styles: [
      { key: "intro", label: "تمهيدي 👶" },
      { key: "repeat", label: "تكراري 🔁" },
      { key: "real", label: "واقعي 🌍" },
      { key: "guided", label: "توجيهي 🤝" },
    ],
  },
  genius: {
    label: "العبقري الطموح (Genius)",
    persona: "دكتور باحث",
    tone: "فصحى أكاديمية",
    catchphrase: "استنتج",
    sessionLength: "1.5-2 ساعة",
    styles: [
      { key: "deductive", label: "استنتاجي 🧠" },
      { key: "integrative", label: "تكاملي 🔗" },
      { key: "socratic", label: "سقراطي ❓" },
      { key: "analytical", label: "تحليلي 📊" },
    ],
  },
  imagine: {
    label: "التخيل المصري (Imagine)",
    persona: "صاحب في القهوة",
    tone: "عامية مصرية بالكامل",
    catchphrase: "تخيل معايا كده...",
    sessionLength: "15-20 دقيقة",
    styles: [
      { key: "cafe", label: "قهوة ☕" },
      { key: "street", label: "شارع 🚶" },
      { key: "home", label: "بيت 🏠" },
      { key: "movie", label: "فيلم 🎬" },
    ],
  },
};
