import Link from 'next/link';
import { INITIAL_STUDENTS } from '@/lib/storage';

export default function StudentsPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Список студентов</h1>
      <div className="bg-white border rounded-lg divide-y">
        {INITIAL_STUDENTS.map((student) => (
          <Link key={student.id} href={`/students/${student.id}`} className="flex justify-between items-center p-4 hover:bg-slate-50">
            <span className="font-medium text-slate-800">{student.full_name}</span>
            <span className="text-sm text-slate-500">{student.group_name || 'Без группы'}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
