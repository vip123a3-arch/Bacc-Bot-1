import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { STORE_ITEMS, STYLE_PRICES, BUNDLES, StoreItemKey } from "@/lib/points";

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ error: "غير مصرح" }, { status: 401 });

  const userId = (session.user as any).id;
  const isAdmin = (session.user as any).isAdmin;
  const body = await req.json();
  const { kind, key, system, style } = body as {
    kind: "item" | "style" | "bundle";
    key: string;
    system?: string;
    style?: string;
  };

  let price = 0;
  let label = "";

  if (kind === "item") {
    const item = STORE_ITEMS[key as StoreItemKey];
    if (!item) return NextResponse.json({ error: "منتج غير موجود" }, { status: 400 });
    price = item.price;
    label = item.label;
  } else if (kind === "style" && system && style) {
    price = STYLE_PRICES[system]?.[style];
    label = `فتح أسلوب ${style} (${system})`;
    if (price == null) return NextResponse.json({ error: "أسلوب غير موجود" }, { status: 400 });
  } else if (kind === "bundle") {
    const bundle = (BUNDLES as any)[key];
    if (!bundle) return NextResponse.json({ error: "باقة غير موجودة" }, { status: 400 });
    price = bundle.price;
    label = bundle.label;
  } else {
    return NextResponse.json({ error: "طلب غير صالح" }, { status: 400 });
  }

  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) return NextResponse.json({ error: "المستخدم غير موجود" }, { status: 404 });

  // 👑 الإدمن يتخطى نظام النقاط بالكامل
  if (!isAdmin) {
    if (user.points < price) {
      return NextResponse.json({ error: "نقاطك غير كافية" }, { status: 402 });
    }
    await prisma.user.update({ where: { id: userId }, data: { points: { decrement: price } } });
    await prisma.transaction.create({
      data: { userId, type: "spend", amount: price, description: label },
    });
  } else {
    await prisma.transaction.create({
      data: { userId, type: "spend", amount: 0, description: `${label} (صلاحية إدمن مجانية)` },
    });
  }

  if (kind === "style" && system && style) {
    await prisma.unlockedStyle.upsert({
      where: { userId_system_style: { userId, system, style } },
      update: {},
      create: { userId, system, style },
    });
  }

  const updated = await prisma.user.findUnique({ where: { id: userId } });
  return NextResponse.json({ ok: true, points: updated?.points });
}
