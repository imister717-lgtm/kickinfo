import './globals.css';
import Link from 'next/link';

export const metadata = {
  title: 'Образовательный портал колледжа',
  description: 'Учебные материалы, новости и расписание',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body className="min-h-screen flex flex-col">
        <header className="bg-slate-900 text-white shadow">
          <div className="max-w-6xl mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-4">
            <Link href="/" className="font-bold text-xl tracking-tight">Портал Колледжа</Link>
            <nav className="flex flex-wrap gap-5 text-sm text-slate-200">
              <Link href="/news" className="hover:text-white">Новости</Link>
              <Link href="/subjects" className="hover:text-white">Предметы</Link>
              <Link href="/materials" className="hover:text-white">Материалы</Link>
              <Link href="/students" className="hover:text-white">Студенты</Link>
              <Link href="/college" className="hover:text-white">Колледж</Link>
              <Link href="/about" className="hover:text-white">О портале</Link>
              <Link href="/teacher" className="text-blue-400 hover:text-blue-300 font-medium">Кабинет преподавателя</Link>
            </nav>
          </div>
        </header>
        <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-8">{children}</main>
        <footer className="bg-white border-t py-6 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} Образовательный портал колледжа
        </footer>
      </body>
    </html>
  );
}
