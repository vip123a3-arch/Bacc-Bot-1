import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { buildEmergencyPrompt, generateContent, EMERGENCY_BONUS_POINTS, SystemKey } from "@/lib/gemini";

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ error: "غير مصرح" }, { status: 401 });

  const userId = (session.user as any).id;
  const { subject, lesson, system } = (await req.json()) as {
    subject: string;
    lesson: string;
    system: SystemKey;
  };

  let result: string;
  try {
    const prompt = buildEmergencyPrompt({ subject, lesson, system });
    result = await generateContent(prompt);
  } catch (e: any) {
    return NextResponse.json({ error: e.message || "فشل تنفيذ البروتوكول" }, { status: 500 });
  }

  // 🎁 منح نقاط تشجيعية + تسجيل الملاحظة
  const [user] = await prisma.$transaction([
    prisma.user.update({
      where: { id: userId },
      data: { points: { increment: EMERGENCY_BONUS_POINTS } },
    }),
    prisma.transaction.create({
      data: {
        userId,
        type: "earn",
        amount: EMERGENCY_BONUS_POINTS,
        description: `نقاط تشجيعية - طوارئ فهم (${subject})`,
      },
    }),
    prisma.achievement.create({
      data: { userId, achievement: `استخدم طوارئ الفهم في: ${lesson}` },
    }),
  ]);

  return NextResponse.json({ ok: true, result, points: user.points });
}
