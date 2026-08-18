import { GoogleGenerativeAI } from "@google/generative-ai";
import { SYSTEMS, SystemKey } from "./systems";

export { SYSTEMS };
export type { SystemKey };

// ⚠️ المفتاح بيتقرأ من متغير البيئة فقط — لازم يتحط في .env.local
// لو مش موجود، بنرمي خطأ واضح بدل ما نكراش بصمت.
function getClient() {
  const key = process.env.GEMINI_API_KEY;
  if (!key) {
    throw new Error(
      "GEMINI_API_KEY غير موجود. أضِفه في ملف .env.local (راجع .env.example)."
    );
  }
  return new GoogleGenerativeAI(key);
}

export function getModel() {
  const genAI = getClient();
  return genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
}

// ============================================================
// 📖 قالب توليد المذكرة الشاملة (البرومت الأساسي المُعتمد)
// ============================================================

export function buildMemoPrompt(params: {
  subject: string;
  unit: string;
  system: SystemKey;
  style: string;
}) {
  const sys = SYSTEMS[params.system];
  const styleLabel =
    sys.styles.find((s) => s.key === params.style)?.label || params.style;

  return `أنت معلم خبير وصانع محتوى تعليمي احترافي لمنصة "باك بوت VIP". المطلوب كتابة وتوليد مذكرة تعليمية شاملة وتفاعلية للمادة والوحدة المحددتين أدناه.

📌 معلومات المذكرة المطلوب توليدها:
- المادة: ${params.subject}
- الصف: الأول الثانوي (مصر)
- الوحدة / الدرس: ${params.unit}
- النظام التعليمي المختار: ${sys.label} — الشخصية: ${sys.persona} | النبرة: ${sys.tone} | جملة مميزة: "${sys.catchphrase}" | مدة الجلسة المستهدفة: ${sys.sessionLength}
- أسلوب الإلقاء المطلوب: ${styleLabel}

📖 الهيكل التفصيلي الملتزم به للمذكرة (باللغة العربية RTL):

1. 🎯 أهداف الدرس: (2-3 أهداف بأسلوب مشجع)
2. 📘 الشرح النظري:
   - شرح مفصل وعميق متوافق مع شخصية ونبرة النظام المختار والأسلوب المحدد
   - "صندوق المصطلحات الجانبي" لتعريف كل مصطلح جديد بشكل مبسط
   - فقرة "تذكير ذهني 💡" لتنبيه الطالب للقطات المهمة
   - فقرة "فكّر معايا 🧠" تحتوي على سؤال تفاعلي يثير التفكير أثناء القراءة
3. ✏️ أمثلة محلولة: (2 إلى 4 أمثلة أو مسائل تشرح طريقة الحل خطوة بخطوة)
4. 📝 تدريبات تفاعلية: (4 إلى 6 أسئلة متنوعة بين اختيار من متعدد وأسئلة مقالية قصيرة)
5. 🔑 إجابات التدريبات: (حلول نموذجية للأسئلة المذكورة أعلاه مع الشرح)
6. 📌 ملخص الدرس: (أهم 3 نقاط في الدرس ملخصة بأسلوب مكثف)
7. 🧠 خريطة ذهنية مقترحة: (وصف للروابط بين المفاهيم في الدرس)

أخرج المذكرة بتنسيق Markdown منظم جداً مع استخدام الأيقونات، والتزم بشخصية ونبرة النظام المختار في كل سطر تكتبه.`;
}

// قالب توليد مذكرة كاملة للمادة/بنك أسئلة (نسخة موسعة تُستخدم عند شراء "مذكرة مادة كاملة" أو "بنك أسئلة")
export function buildFullNotePrompt(params: {
  subject: string;
  system: SystemKey;
  style: string;
}) {
  const base = buildMemoPrompt({
    subject: params.subject,
    unit: "كل وحدات المادة",
    system: params.system,
    style: params.style,
  });
  return `${base}

ملحوظة إضافية: هذه مذكرة شاملة لكامل المادة، فبعد الهيكل السابق أضِف:
- فهرس تفاعلي في البداية يضم كل الوحدات
- بنك أسئلة نهائي من 50 إلى 100 سؤال متنوع مع الإجابات
- مسرد للمصطلحات والقوانين في نهاية المذكرة`;
}

// ============================================================
// 📸 محلل الصور والمسائل (Solver) — Gemini Vision/OCR
// ============================================================

export const SOLVER_SYSTEM_PROMPT = `أنت "محلل باك بوت" — مساعد ذكاء اصطناعي متخصص في تحليل صور الواجبات والمسائل الدراسية لطلاب الصف الأول الثانوي في مصر.

عند استلام صورة:
1. اقرأ محتواها بدقة (نص، معادلة رياضية، رسم بياني، أو نص عربي يحتاج إعراب).
2. حدد نوع المسألة (رياضيات، علوم، إعراب نحوي... إلخ).
3. اشرح طريقة الحل خطوة بخطوة بوضوح، بدون تخطي أي خطوة منطقية.
4. لو النص عربي ويحتاج إعراب، أعرب كل كلمة بالترتيب.
5. اختم بالإجابة النهائية بشكل واضح ومميز.

أخرج ردك بتنسيق Markdown منظم بعناوين فرعية وأيقونات مناسبة.`;

// ============================================================
// 🚨 بروتوكول طوارئ الفهم — عند ضغط الطالب على "مش فاهم"
// ============================================================

export const EMERGENCY_STEPS = [
  { key: "calm", label: "تهدئة الطالب", icon: "🤗" },
  { key: "bottom", label: "الذهاب للقاع (تبسيط الأساس)", icon: "⬇️" },
  { key: "analogy", label: "تشبيه مخصص (كرة / أكل / ألعاب)", icon: "⚽" },
  { key: "draw", label: "الشرح بالرسم", icon: "✏️" },
  { key: "micro", label: "تقسيم مجهري (30 ثانية لكل فكرة)", icon: "🔬" },
  { key: "persona", label: "تغيير الشخصية", icon: "🎭" },
  { key: "resources", label: "اقتراح مصادر إضافية", icon: "📚" },
  { key: "switch", label: "تغيير المادة مؤقتاً", icon: "🔄" },
  { key: "log", label: "تسجيل الملاحظة للمتابعة", icon: "📝" },
  { key: "reward", label: "منح 20 نقطة تشجيعية", icon: "🎁" },
];

export const EMERGENCY_BONUS_POINTS = 20;

export function buildEmergencyPrompt(params: {
  subject: string;
  lesson: string;
  system: SystemKey;
}) {
  const sys = SYSTEMS[params.system];
  return `الطالب ضغط زر "مش فاهم" في درس "${params.lesson}" بمادة "${params.subject}". أنت الآن في وضع "طوارئ الفهم" — نفّذ البروتوكول التالي بالترتيب وبأسلوب ${sys.persona} (${sys.tone}):

1. 🤗 هدّئ الطالب واطمنه إن مفيش مشكلة في إنه مش فاهم
2. ⬇️ ارجع لأبسط أساس ممكن في الفكرة
3. ⚽ اضرب تشبيه من حياة يومية (كرة، أكل، لعبة)
4. ✏️ اشرح بطريقة يقدر يتخيلها كأنها مرسومة قدامه
5. 🔬 قسّم الفكرة لأجزاء صغيرة جداً (كل جزء يتشرح في جملتين بس)
6. 🎭 غيّر أسلوب الشرح كامل عن اللي فات
7. 📚 اقترح مصدر بسيط إضافي (فيديو أو مثال) يفهمه منه
8. 🔄 اقترح إنه ياخد بريك ويجرب مادة تانية شوية

اكتب الرد بأسلوب داعم ومطمئن جداً، بدون تعقيد، وبعامية بسيطة.`;
}

export async function generateContent(prompt: string) {
  const model = getModel();
  const result = await model.generateContent(prompt);
  return result.response.text();
}

export async function generateVisionContent(prompt: string, imageBase64: string, mimeType: string) {
  const model = getModel();
  const result = await model.generateContent([
    prompt,
    { inlineData: { data: imageBase64, mimeType } },
  ]);
  return result.response.text();
}
