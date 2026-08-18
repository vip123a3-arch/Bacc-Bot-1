import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { SYSTEMS } from "@/lib/systems";
import SystemPicker from "./SystemPicker";

export default async function SystemsPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user) redirect("/login");

  const userId = (session.user as any).id;
  const user = await prisma.user.findUnique({ where: { id: userId } });
  const unlocked = await prisma.unlockedStyle.findMany({ where: { userId } });

  return (
    <div className="animate-fade-in space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-extrabold">أنظمة وأساليب التعلم ⚙️</h1>
        <p className="text-slate-400 mt-1">اختار الشخصية والأسلوب اللي يناسب مزاجك النهاردة</p>
      </div>

      <SystemPicker
        systems={SYSTEMS}
        currentSystem={user?.system || "normal"}
        currentStyle={user?.style || "classic"}
        unlockedKeys={unlocked.map((u) => `${u.system}:${u.style}`)}
      />
    </div>
  );
}
