import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { STORE_ITEMS, BUNDLES } from "@/lib/points";
import StoreGrid from "./StoreGrid";

export default async function StorePage() {
  const session = await getServerSession(authOptions);
  if (!session?.user) redirect("/login");

  const userId = (session.user as any).id;
  const user = await prisma.user.findUnique({ where: { id: userId } });

  return (
    <div className="animate-fade-in space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold">المتجر وسوق النقاط 🛍️</h1>
          <p className="text-slate-400 mt-1">استبدل نقاطك بمذكرات وأساليب تعلم مميزة</p>
        </div>
        <div className="badge text-base">⭐ رصيدك: {user?.points ?? 0} نقطة</div>
      </div>

      <StoreGrid items={STORE_ITEMS} bundles={BUNDLES} isAdmin={(session.user as any).isAdmin} />
    </div>
  );
}
