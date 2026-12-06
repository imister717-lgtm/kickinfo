import Link from 'next/link';
import { INITIAL_STUDENTS } from '@/lib/storage';

export function generateStaticParams() {
  return INITIAL_STUDENTS.map((student) => ({ id: String(student.id) }));
}

export default async function StudentDetailPage({ params }) {
  const { id } = await params;
  const student = INITIAL_STUDENTS.find((s) => String(s.id) === String(id));
  if (!student) return <p className="text-slate-600">Профиль студента не найден.</p>;

  return (
    <div className="bg-white p-6 rounded-lg border shadow-sm space-y-3">
      <Link href="/students" className="text-sm text-blue-600 hover:underline">← Назад к списку</Link>
      <h1 className="text-2xl font-bold">{student.full_name}</h1>
      <p className="text-slate-600">Группа: {student.group_name || 'Не указана'}</p>
      <p className="text-sm text-slate-400">ID: {student.id}</p>
    </div>
  );
}