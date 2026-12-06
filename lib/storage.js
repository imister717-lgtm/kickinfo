'use client';

import { INITIAL_SUBJECTS, INITIAL_MATERIALS } from '@/lib/data';

const STORAGE_KEYS = {
  MATERIALS: 'portal_materials_v1',
  AUTH: 'portal_teacher_auth_v1',
};

export function getMaterials() {
  if (typeof window === 'undefined') return INITIAL_MATERIALS;
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.MATERIALS);
    if (!saved) {
      localStorage.setItem(STORAGE_KEYS.MATERIALS, JSON.stringify(INITIAL_MATERIALS));
      return INITIAL_MATERIALS;
    }
    return JSON.parse(saved);
  } catch {
    return INITIAL_MATERIALS;
  }
}

export function addMaterial(newItem) {
  const current = getMaterials();
  const subject = INITIAL_SUBJECTS.find((s) => String(s.id) === String(newItem.subject_id));
  const created = {
    id: Date.now(),
    title: newItem.title,
    description: newItem.description || '',
    subject_id: subject ? subject.id : null,
    subject_name: subject ? subject.name : null,
    file_name: newItem.file_name,
    file_data_url: newItem.file_data_url || null,
    file_content: newItem.file_content || null,
    created_at: new Date().toISOString(),
  };
  const updated = [created, ...current];
  localStorage.setItem(STORAGE_KEYS.MATERIALS, JSON.stringify(updated));
  return updated;
}

export function deleteMaterial(id) {
  const updated = getMaterials().filter((m) => m.id !== id);
  localStorage.setItem(STORAGE_KEYS.MATERIALS, JSON.stringify(updated));
  return updated;
}

export function downloadMaterialFile(material) {
  if (material.file_data_url) {
    const link = document.createElement('a');
    link.href = material.file_data_url;
    link.download = material.file_name || 'material';
    document.body.appendChild(link);
    link.click();
    link.remove();
    return;
  }
  const text = material.file_content || `${material.title}\n\n${material.description || ''}`;
  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = material.file_name || `${material.title}.txt`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

export function exportMaterialsCsv() {
  const materials = getMaterials();
  const csvRows = [
    ['ID', 'Название', 'Дисциплина', 'Имя файла', 'Дата загрузки'].join(';'),
    ...materials.map((m) =>
      [
        m.id,
        `"${(m.title || '').replace(/"/g, '""')}"`,
        `"${(m.subject_name || 'Без привязки').replace(/"/g, '""')}"`,
        `"${(m.file_name || '').replace(/"/g, '""')}"`,
        m.created_at,
      ].join(';')
    ),
  ];
  const blob = new Blob(['\uFEFF' + csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'materials_export.csv';
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

export function getTeacherUser() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.AUTH);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function loginTeacher(email, password) {
  if (!email || !password || password.length < 4) {
    return { error: 'Введите корректный Email и пароль (минимум 4 символа)' };
  }
  const user = { email, role: 'teacher' };
  localStorage.setItem(STORAGE_KEYS.AUTH, JSON.stringify(user));
  return { user };
}

export function logoutTeacher() {
  localStorage.removeItem(STORAGE_KEYS.AUTH);
}