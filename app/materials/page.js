'use client';
import { useEffect, useState } from 'react';
import { getMaterials } from '@/lib/storage';
import MaterialRow from '@/components/MaterialRow';

export default function MaterialsPage() {
  const [materials, setMaterials] = useState([]);
  useEffect(() => { setMaterials(getMaterials()); }, []);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Учебные и методические материалы</h1>
      {!materials.length ? (
        <p className="text-slate-500">Материалы еще не загружены.</p>
      ) : (
        <div className="space-y-3">
          {materials.map((m) => <MaterialRow key={m.id} material={m} />)}
        </div>
      )}
    </div>
  );
}
