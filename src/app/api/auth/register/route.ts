import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { isAdminUser } from "@/lib/points";

export async function POST(req: Request) {
  try {
    const { name, email, password, studentId } = await req.json();

    if (!name || !email || !password || !studentId) {
      return NextResponse.json({ error: "من فضلك املأ كل الحقول" }, { status: 400 });
    }

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json({ error: "البريد الإلكتروني مستخدم بالفعل" }, { status: 409 });
    }

    const hashed = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashed,
        studentId,
        isAdmin: isAdminUser(studentId),
        points: 5, // مكافأة أول دخول
      },
    });

    await prisma.transaction.create({
      data: { userId: user.id, type: "earn", amount: 5, description: "مكافأة الانضمام" },
    });

    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json({ error: "حدث خطأ في السيرفر" }, { status: 500 });
  }
}
