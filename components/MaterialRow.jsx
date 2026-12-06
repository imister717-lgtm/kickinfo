'use client';
import { formatDate } from '@/lib/util';
import { downloadMaterialFile } from '@/lib/storage';

export default function MaterialRow({ material }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-white border rounded-lg shadow-sm gap-4">
      <div>
        <h3 className="font-semibold text-lg text-slate-800">{material.title}</h3>
        {material.description && <p className="text-sm text-slate-600 mt-1">{material.description}</p>}
        <div className="text-xs text-slate-400 mt-2 flex flex-wrap gap-3">
          {material.subject_name && <span>Предмет: {material.subject_name}</span>}
          <span>Файл: {material.file_name}</span>
          <span>Добавлено: {formatDate(material.created_at)}</span>
        </div>
      </div>
      <button
        type="button"
        onClick={() => downloadMaterialFile(material)}
        className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition shrink-0"
      >
        Скачать файл
      </button>
    </div>
  );
}
