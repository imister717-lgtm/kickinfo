'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import UploadForm from '@/components/UploadForm';
import { INITIAL_SUBJECTS } from '@/lib/data';
import { getMaterials, deleteMaterial, exportMaterialsCsv, getTeacherUser, logoutTeacher } from '@/lib/storage';

export default function TeacherPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [materials, setMaterials] = useState([]);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const currentUser = getTeacherUser();
    if (!currentUser) { router.replace('/login'); return; }
    setUser(currentUser);
    setMaterials(getMaterials());
    setChecked(true);
  }, [router]);

  function handleLogout() { logoutTeacher(); router.push('/login'); }
  function handleDelete(id) { setMaterials(deleteMaterial(id)); }

  if (!checked) return <p className="text-slate-500">Загрузка кабинета...</p>;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-4 rounded-lg border">
        <div>
          <h1 className="text-xl font-bold">Кабинет преподавателя</h1>
          <p className="text-sm text-slate-500">{user?.email}</p>
        </div>
        <div className="flex gap-3">
          <button type="button" onClick={exportMaterialsCsv} className="px-4 py-2 text-sm bg-slate-100 text-slate-800 rounded hover:bg-slate-200">Экспорт в CSV</button>
          <button type="button" onClick={handleLogout} className="px-4 py-2 text-sm bg-red-50 text-red-600 rounded hover:bg-red-100">Выйти</button>
        </div>
      </div>
      <UploadForm subjects={INITIAL_SUBJECTS} onUploaded={setMaterials} />
      <div className="bg-white p-6 rounded-lg border shadow-sm">
        <h2 className="text-lg font-semibold mb-3">Загруженные материалы ({materials.length})</h2>
        <ul className="divide-y text-sm">
          {materials.map((item) => (
            <li key={item.id} className="py-2.5 flex items-center justify-between gap-4">
              <div>
                <span className="font-medium text-slate-800">{item.title}</span>
                <span className="text-slate-400 ml-2">({item.file_name})</span>
              </div>
              <button type="button" onClick={() => handleDelete(item.id)} className="text-xs text-red-600 hover:underline shrink-0">Удалить</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
