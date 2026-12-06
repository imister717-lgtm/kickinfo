import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="space-y-8">
      <section className="bg-white p-8 rounded-xl border shadow-sm">
        <h1 className="text-3xl font-bold text-slate-900">Добро пожаловать на образовательный портал</h1>
        <p className="text-slate-600 mt-3 max-w-2xl">
          Единая информационная система для студентов и преподавателей: методические пособия, список дисциплин, новости учебного заведения и списки групп.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/materials" className="px-5 py-2.5 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700">Перейти к материалам</Link>
          <Link href="/login" className="px-5 py-2.5 bg-slate-100 text-slate-800 rounded-lg font-medium hover:bg-slate-200">Вход для сотрудников</Link>
        </div>
      </section>
    </div>
  );
}
