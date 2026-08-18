// نظام النقاط، المتجر، وصلاحيات الإدمن — Bacc-Bot VIP

export const ADMIN_ID = process.env.ADMIN_ID || "6371860942";

// ✅ طرق كسب النقاط
export const EARN_RULES = {
  daily_login: { points: 5, label: "دخول يومي" },
  study_lesson: { points: 10, label: "مذاكرة درس" },
  short_quiz: { points: 5, label: "حل اختبار قصير" },
  long_quiz: { points: 15, label: "اختبار طويل" },
  quiz_over_80: { points: 5, label: "تجاوز 80% في اختبار" },
  full_unit: { points: 25, label: "إنهاء وحدة كاملة" },
  final_review: { points: 50, label: "مراجعة نهائية" },
  share_answer: { points: 3, label: "مشاركة إجابة" },
  invite_friend: { points: 20, label: "دعوة صديق" },
} as const;

export type EarnAction = keyof typeof EARN_RULES;

// 🛒 المتجر — عناصر عامة
export const STORE_ITEMS = {
  unit_note_pdf: { price: 30, label: "مذكرة وحدة PDF" },
  full_subject_note: { price: 100, label: "مذكرة مادة كاملة" },
  premium_note: { price: 150, label: "مذكرة بلس" },
  unit_question_bank: { price: 20, label: "بنك أسئلة الوحدة" },
  subject_question_bank: { price: 60, label: "بنك المادة" },
  quick_summary: { price: 40, label: "ملخص سريع" },
  mind_maps: { price: 30, label: "خرائط ذهنية" },
  custom_note: { price: 200, label: "توليد مذكرة مخصصة" },
  unlock_system: { price: 100, label: "فك قفل نظام جديد" },
} as const;

export type StoreItemKey = keyof typeof STORE_ITEMS;

// 🎭 أسعار الأساليب لكل نظام
export const STYLE_PRICES: Record<string, Record<string, number>> = {
  distracted: { shock: 50, tiktok: 60, visual: 55, chunked: 45 },
  zero: { intro: 40, repeat: 45, real: 50, guided: 35 },
  genius: { deductive: 70, integrative: 75, socratic: 80, analytical: 65 },
};

// 📦 باقات التوفير
export const BUNDLES = {
  distracted: { price: 180, label: "باقة Distracted الشاملة" },
  zero: { price: 150, label: "باقة Zero الشاملة" },
  genius: { price: 250, label: "باقة Genius الشاملة" },
  everything: { price: 500, label: "الباقة الشاملة الكاملة" },
} as const;

export function isAdminUser(studentId: string) {
  return studentId === ADMIN_ID;
}
