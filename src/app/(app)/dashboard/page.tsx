import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import EmergencyButton from "@/components/EmergencyButton";
import { Flame, Trophy, BookOpenCheck, Star, Target } from "lucide-react";
import { CURRICULUM } from "@/lib/curriculum";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user) redirect("/login");

  const userId = (session.user as any).id;
  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: { progress: true, achievements: { orderBy: { dateEarned: "desc" }, take: 5 } },
  });

  const completedLessons = user?.progress.filter((p) => p.status === "completed").length || 0;
  const dailyChallenge = CURRICULUM[new Date().getDate() % CURRICULUM.length];

  const stats = [
    { label: "النقاط", value: user?.points ?? 0, icon: Star, color: "from-amber-400 to-orange-500" },
    { label: "أيام متتالية", value: user?.streakDays ?? 0, icon: Flame, color: "from-red-400 to-rose-500" },
    { label: "دروس مكتملة", value: completedLessons, icon: BookOpenCheck, color: "from-emerald-400 to-teal-500" },
    { label: "إنجازات", value: user?.achievements.length ?? 0, icon: Trophy, color: "from-purple-400 to-violet-500" },
  ];

  return (
    <div className="animate-fade-in space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-extrabold">أهلاً بيك يا {user?.name} 👋</h1>
        <p className="text-slate-400 mt-1">جاهز تكمل رحلتك النهاردة؟</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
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

      <div className="grid md:grid-cols-3 gap-4">
        <div className="card md:col-span-2 bg-gradient-to-l from-blue-600 to-emerald-500 text-white border-0">
          <div className="flex items-center gap-2 mb-2 font-bold">
            <Target size={20} /> التحدي اليومي
          </div>
          <p className="text-lg font-extrabold mb-1">{dailyChallenge.icon} {dailyChallenge.name}</p>
          <p className="text-white/80 text-sm mb-4">ذاكر أول درس من أول وحدة النهاردة واكسب 10 نقاط إضافية!</p>
          <a href={`/subject/${dailyChallenge.id}`} className="inline-block bg-white text-blue-700 font-bold px-4 py-2 rounded-xl text-sm">
            ابدأ التحدي
          </a>
        </div>

        <div className="card">
          <div className="font-bold mb-3">🏆 آخر إنجازاتك</div>
          {user?.achievements.length ? (
            <ul className="space-y-2 text-sm">
              {user.achievements.map((a) => (
                <li key={a.id} className="text-slate-500 dark:text-slate-400">🔸 {a.achievement}</li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-slate-400">لسه مفيش إنجازات، يلا ابدأ!</p>
          )}
        </div>
      </div>

      <EmergencyButton system={user?.system} />
    </div>
  );
}
