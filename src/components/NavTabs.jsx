export default function NavTabs({ activo, onChange }) {
  const tabs = [
    { id: 'atenciones', label: '📊 Atenciones',   desc: 'Tendencias y KPIs' },
    { id: 'hospitales', label: '🏥 Eficiencia',    desc: 'Hospitales' },
    { id: 'pacientes',  label: '👥 Pacientes',     desc: 'Perfil demográfico' },
  ];

  return (
    <div className="flex flex-wrap gap-2 mb-6">
      {tabs.map(tab => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className={`flex flex-col items-start px-5 py-3 rounded-xl border transition-all duration-300 text-left ${
            activo === tab.id
              ? 'border-blue-400/60 bg-blue-400/10 shadow-[0_0_20px_rgba(94,196,255,0.2)]'
              : 'border-white/10 bg-white/5 hover:border-purple-400/40 hover:bg-purple-400/5'
          }`}
        >
          <span className={`font-semibold text-sm ${activo === tab.id ? 'text-blue-300' : 'text-gray-300'}`}>
            {tab.label}
          </span>
          <span className="text-xs text-gray-500 mt-0.5">{tab.desc}</span>
        </button>
      ))}
    </div>
  );
}
