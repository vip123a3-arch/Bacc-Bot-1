import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { buildMemoPrompt, generateContent, SystemKey } from "@/lib/gemini";
import { STORE_ITEMS } from "@/lib/points";

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ error: "غير مصرح" }, { status: 401 });

  const userId = (session.user as any).id;
  const isAdmin = (session.user as any).isAdmin;
  const { subject, unit, system, style } = (await req.json()) as {
    subject: string;
    unit: string;
    system: SystemKey;
    style: string;
  };

  if (!subject || !unit || !system || !style) {
    return NextResponse.json({ error: "بيانات ناقصة" }, { status: 400 });
  }

  const price = STORE_ITEMS.unit_note_pdf.price;
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) return NextResponse.json({ error: "المستخدم غير موجود" }, { status: 404 });

  if (!isAdmin && user.points < price) {
    return NextResponse.json({ error: "نقاطك غير كافية لتوليد المذكرة" }, { status: 402 });
  }

  let content: string;
  try {
    const prompt = buildMemoPrompt({ subject, unit, system, style });
    content = await generateContent(prompt);
  } catch (e: any) {
    return NextResponse.json({ error: e.message || "فشل توليد المذكرة" }, { status: 500 });
  }

  if (!isAdmin) {
    await prisma.$transaction([
      prisma.user.update({ where: { id: userId }, data: { points: { decrement: price } } }),
      prisma.transaction.create({
        data: { userId, type: "spend", amount: price, description: `مذكرة: ${subject} - ${unit}` },
      }),
    ]);
  }

  const note = await prisma.purchasedNote.create({
    data: { userId, subject, unit, system, style, content },
  });

  return NextResponse.json({ ok: true, note });
}
