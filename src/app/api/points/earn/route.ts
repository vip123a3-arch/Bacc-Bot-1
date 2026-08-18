import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { EARN_RULES, EarnAction } from "@/lib/points";

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ error: "غير مصرح" }, { status: 401 });

  const { action } = (await req.json()) as { action: EarnAction };
  const rule = EARN_RULES[action];
  if (!rule) return NextResponse.json({ error: "إجراء غير معروف" }, { status: 400 });

  const userId = (session.user as any).id;

  const [user] = await prisma.$transaction([
    prisma.user.update({
      where: { id: userId },
      data: { points: { increment: rule.points }, lastActive: new Date() },
    }),
    prisma.transaction.create({
      data: { userId, type: "earn", amount: rule.points, description: rule.label },
    }),
  ]);

  return NextResponse.json({ points: user.points, earned: rule.points });
}
