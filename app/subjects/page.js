import { INITIAL_SUBJECTS } from '@/lib/storage';

export default function SubjectsPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Учебные дисциплины</h1>
      <div className="grid sm:grid-cols-2 gap-4">
        {INITIAL_SUBJECTS.map((subj) => (
          <div key={subj.id} className="bg-white p-5 rounded-lg border shadow-sm">
            <h2 className="font-semibold text-lg">{subj.name}</h2>
            {subj.teacher_name && <p className="text-xs text-blue-600 mt-1">Преподаватель: {subj.teacher_name}</p>}
            <p className="text-sm text-slate-600 mt-2">{subj.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
