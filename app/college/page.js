export default function CollegePage() {
  return (
    <div className="bg-white p-6 rounded-lg border shadow-sm space-y-4">
      <h1 className="text-2xl font-bold">Сведения об образовательной организации</h1>
      <p className="text-slate-600">
        Здесь размещается информация об истории колледжа, направлениях подготовки, администрации и контактных данных приемной комиссии.
      </p>
      <div className="grid sm:grid-cols-2 gap-4 pt-2">
        <div className="p-4 bg-slate-50 rounded border">
          <h3 className="font-semibold">Режим работы</h3>
          <p className="text-sm text-slate-600 mt-1">Пн–Сб: 08:30 – 18:00</p>
        </div>
        <div className="p-4 bg-slate-50 rounded border">
          <h3 className="font-semibold">Учебный отдел</h3>
          <p className="text-sm text-slate-600 mt-1">Кабинет 204, тел. +7 (000) 000-00-00</p>
        </div>
      </div>
    </div>
  );
}
