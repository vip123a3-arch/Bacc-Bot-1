import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { SOLVER_SYSTEM_PROMPT, generateVisionContent } from "@/lib/gemini";

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ error: "غير مصرح" }, { status: 401 });

  const { imageBase64, mimeType, question } = (await req.json()) as {
    imageBase64: string;
    mimeType: string;
    question?: string;
  };

  if (!imageBase64) return NextResponse.json({ error: "لم يتم إرسال صورة" }, { status: 400 });

  try {
    const prompt = `${SOLVER_SYSTEM_PROMPT}\n\n${question ? `ملاحظة الطالب: ${question}` : ""}`;
    const result = await generateVisionContent(prompt, imageBase64, mimeType || "image/jpeg");
    return NextResponse.json({ ok: true, result });
  } catch (e: any) {
    return NextResponse.json({ error: e.message || "فشل تحليل الصورة" }, { status: 500 });
  }
}
