'use client';

const STORAGE_KEYS = {
  MATERIALS: 'portal_materials_v1',
  AUTH: 'portal_teacher_auth_v1',
};

export const INITIAL_SUBJECTS = [
  { id: 1, name: 'Компьютерные сети и телекоммуникации', teacher_name: 'Иванов А.С.', description: 'Архитектура стека TCP/IP, маршрутизация, коммутация, настройка сетевого оборудования и диагностика.' },
  { id: 2, name: 'Базы данных и SQL', teacher_name: 'Петрова Е.В.', description: 'Проектирование реляционных схем, нормализация, транзакции, индексы и оптимизация запросов.' },
  { id: 3, name: 'Операционные системы и администрирование', teacher_name: 'Смирнов Д.Н.', description: 'Управление процессами и памятью, файловые системы Linux/Windows, автоматизация и безопасность.' },
  { id: 4, name: 'Веб-разработка и современные фреймворки', teacher_name: 'Козлова М.И.', description: 'HTML5, CSS3, JavaScript, компонентный подход в React и построение клиентских приложений.' },
];

export const INITIAL_NEWS = [
  { id: 1, title: 'Открыт доступ к методическим материалам на весенний семестр', content: 'В раздел «Материалы» добавлены конспекты лекций и лабораторные практикумы по компьютерным сетям и базам данных.', created_at: '2026-12-01T10:00:00Z' },
  { id: 2, title: 'График проведения консультаций перед зачётной неделей', content: 'Консультации проводятся в аудиториях 204 и 312 с 14:00 до 17:00 согласно расписанию кафедр.', created_at: '2026-11-25T14:30:00Z' },
  { id: 3, title: 'Обновление образовательного портала', content: 'Запущена обновлённая версия информационной системы колледжа с быстрым поиском по дисциплинам и группам.', created_at: '2026-11-18T09:15:00Z' },
];

export const INITIAL_STUDENTS = [
  { id: '1', full_name: 'Алексеев Дмитрий Сергеевич', group_name: 'ИС-31' },
  { id: '2', full_name: 'Борисова Анна Михайловна', group_name: 'ИС-31' },
  { id: '3', full_name: 'Васильев Максим Андреевич', group_name: 'КС-22' },
  { id: '4', full_name: 'Громова Екатерина Олеговна', group_name: 'КС-22' },
  { id: '5', full_name: 'Денисов Артём Викторович', group_name: 'ПБ-41' },
];

export const INITIAL_MATERIALS = [
  {
    id: 1,
    title: 'Лекция №1. Модель OSI и стек протоколов TCP/IP',
    description: 'Разбор уровней сетевого взаимодействия, инкапсуляция пакетов и адресация IPv4/IPv6.',
    subject_id: 1,
    subject_name: 'Компьютерные сети и телекоммуникации',
    file_name: 'lecture_01_osi_tcpip.txt',
    file_content: 'Лекция №1. Модель OSI и стек протоколов TCP/IP.\n\n1. Физический уровень\n2. Канальный уровень\n3. Сетевой уровень (IP)\n4. Транспортный уровень (TCP/UDP)\n5. Прикладной уровень (HTTP, DNS, SSH)',
    created_at: '2026-11-20T12:00:00Z',
  },
  {
    id: 2,
    title: 'Практикум №2. Проектирование таблиц и связи в SQL',
    description: 'Примеры создания таблиц, первичных и внешних ключей, базовые выборки JOIN.',
    subject_id: 2,
    subject_name: 'Базы данных и SQL',
    file_name: 'practice_02_sql_joins.sql',
    file_content: 'CREATE TABLE students (\n  id SERIAL PRIMARY KEY,\n  full_name TEXT NOT NULL,\n  group_name TEXT\n);\n\nSELECT * FROM students ORDER BY full_name;',
    created_at: '2026-11-28T15:20:00Z',
  },
];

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
