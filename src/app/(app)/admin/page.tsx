import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { Users, Coins, FileText, ShieldCheck } from "lucide-react";

export default async function AdminPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user) redirect("/login");
  if (!(session.user as any).isAdmin) redirect("/dashboard");

  const [userCount, noteCount, totalPointsAgg, users] = await Promise.all([
    prisma.user.count(),
    prisma.purchasedNote.count(),
    prisma.user.aggregate({ _sum: { points: true } }),
    prisma.user.findMany({
      orderBy: { joinDate: "desc" },
      take: 20,
      select: { id: true, name: true, email: true, points: true, system: true, isAdmin: true, joinDate: true },
    }),
  ]);

  const stats = [
    { label: "إجمالي الطلاب", value: userCount, icon: Users, color: "from-blue-500 to-indigo-600" },
    { label: "مذكرات مولّدة", value: noteCount, icon: FileText, color: "from-emerald-500 to-teal-600" },
    { label: "نقاط في التداول", value: totalPointsAgg._sum.points || 0, icon: Coins, color: "from-amber-500 to-orange-600" },
  ];

  return (
    <div className="animate-fade-in space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-600 to-purple-500 flex items-center justify-center text-white">
          <ShieldCheck size={22} />
        </div>
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold">لوحة الإدمن 👑</h1>
          <p className="text-slate-400">إدارة المنصة والطلاب</p>
        </div>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="card">
              <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center text-white mb-3`}>
                <Icon size={20} />
              </div>
              <div className="text-2xl font-extrabold">{s.value}</div>
              <div className="text-sm text-slate-400">{s.label}</div>
            </div>
          );
        })}
      </div>

      <div className="card overflow-x-auto">
        <h2 className="font-extrabold mb-4">آخر الطلاب المسجلين</h2>
        <table className="w-full text-sm text-right">
          <thead>
            <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400">
              <th className="py-2 px-2">الاسم</th>
              <th className="py-2 px-2">البريد</th>
              <th className="py-2 px-2">النظام</th>
              <th className="py-2 px-2">النقاط</th>
              <th className="py-2 px-2">الصلاحية</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-b border-slate-50 dark:border-slate-800/50">
                <td className="py-2 px-2 font-semibold">{u.name}</td>
                <td className="py-2 px-2 text-slate-400">{u.email}</td>
                <td className="py-2 px-2">{u.system}</td>
                <td className="py-2 px-2 font-bold text-amber-500">{u.points}</td>
                <td className="py-2 px-2">
                  {u.isAdmin ? <span className="badge">إدمن</span> : "طالب"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
