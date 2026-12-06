'use client';
import { useState } from 'react';
import { addMaterial } from '@/lib/storage';

export default function UploadForm({ subjects, onUploaded }) {
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  function readFileAsDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    const formData = new FormData(e.target);
    const title = formData.get('title');
    const description = formData.get('description');
    const subjectId = formData.get('subject_id');
    const file = formData.get('file');

    if (!file || file.size === 0) {
      setLoading(false);
      setStatus({ type: 'error', text: 'Выберите файл' });
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setLoading(false);
      setStatus({ type: 'error', text: 'Размер файла не должен превышать 2 МБ' });
      return;
    }
    try {
      const dataUrl = await readFileAsDataUrl(file);
      const updated = addMaterial({ title, description, subject_id: subjectId, file_name: file.name, file_data_url: dataUrl });
      setStatus({ type: 'success', text: 'Материал успешно загружен!' });
      e.target.reset();
      if (onUploaded) onUploaded(updated);
    } catch {
      setStatus({ type: 'error', text: 'Не удалось сохранить файл' });
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded-lg border shadow-sm">
      <h2 className="text-lg font-semibold text-slate-800">Загрузить учебный материал</h2>
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Название</label>
        <input name="title" required placeholder="Например: Лекция №1. Введение в базы данных" className="w-full border rounded-md px-3 py-2 text-sm" />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Дисциплина</label>
        <select name="subject_id" className="w-full border rounded-md px-3 py-2 text-sm">
          <option value="">Без привязки к предмету</option>
          {subjects?.map((subj) => (
            <option key={subj.id} value={subj.id}>{subj.name}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Описание</label>
        <textarea name="description" rows="2" placeholder="Краткое описание файла..." className="w-full border rounded-md px-3 py-2 text-sm" />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Файл (до 2 МБ)</label>
        <input name="file" type="file" required className="w-full text-sm text-slate-600" />
      </div>
      {status && <p className={`text-sm ${status.type === 'error' ? 'text-red-600' : 'text-green-600'}`}>{status.text}</p>}
      <button type="submit" disabled={loading} className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 disabled:opacity-50">
        {loading ? 'Загрузка...' : 'Опубликовать'}
      </button>
    </form>
  );
}
