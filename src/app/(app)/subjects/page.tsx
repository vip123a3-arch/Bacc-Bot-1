import Link from "next/link";
import { CURRICULUM } from "@/lib/curriculum";
import { ChevronLeft } from "lucide-react";

export default function SubjectsPage() {
  return (
    <div className="animate-fade-in space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-extrabold">فهرس المواد 📚</h1>
        <p className="text-slate-400 mt-1">اختار المادة اللي عاوز تذاكرها دلوقتي</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {CURRICULUM.map((subject) => {
          const lessonCount = subject.units.reduce((a, u) => a + u.lessons.length, 0);
          return (
            <Link
              key={subject.id}
              href={`/subject/${subject.id}`}
              className="card group cursor-pointer hover:-translate-y-1"
            >
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${subject.color} flex items-center justify-center text-2xl mb-4 text-white shadow-sm`}>
                {subject.icon}
              </div>
              <h3 className="font-extrabold text-lg mb-1">{subject.name}</h3>
              <p className="text-sm text-slate-400 mb-4">
                {subject.units.length} وحدات · {lessonCount} درس
              </p>
              <div className="flex items-center gap-1 text-sm font-bold text-blue-600 group-hover:gap-2 transition-all">
                ابدأ المذاكرة <ChevronLeft size={16} />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
