import { getSubject } from "@/lib/curriculum";
import { notFound } from "next/navigation";
import LessonExplorer from "./LessonExplorer";

export default function SubjectPage({ params }: { params: { subjectId: string } }) {
  const subject = getSubject(params.subjectId);
  if (!subject) return notFound();

  return (
    <div className="animate-fade-in space-y-6">
      <div className="flex items-center gap-4">
        <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${subject.color} flex items-center justify-center text-2xl text-white`}>
          {subject.icon}
        </div>
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold">{subject.name}</h1>
          <p className="text-slate-400">{subject.units.length} وحدات دراسية</p>
        </div>
      </div>

      <LessonExplorer subject={subject} />
    </div>
  );
}
