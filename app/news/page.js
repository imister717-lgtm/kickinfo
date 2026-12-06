import { INITIAL_NEWS } from '@/lib/storage';
import { formatDate } from '@/lib/util';

export default function NewsPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Новости и объявления</h1>
      {INITIAL_NEWS.map((item) => (
        <article key={item.id} className="bg-white p-5 rounded-lg border shadow-sm">
          <span className="text-xs text-slate-400">{formatDate(item.created_at)}</span>
          <h2 className="text-lg font-semibold mt-1">{item.title}</h2>
          <p className="text-slate-600 mt-2 text-sm whitespace-pre-line">{item.content}</p>
        </article>
      ))}
    </div>
  );
}
