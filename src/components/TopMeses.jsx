export default function TopMeses({ data }) {
  const styles = [
    { border: 'border-yellow-400/20', bg: 'bg-yellow-500/10', text: 'text-yellow-300', emoji: '🥇' },
    { border: 'border-gray-400/20',   bg: 'bg-gray-400/10',   text: 'text-gray-300',   emoji: '🥈' },
    { border: 'border-amber-600/20',  bg: 'bg-amber-600/10',  text: 'text-amber-500',  emoji: '🥉' },
  ];

  return (
    <div className="neon-card rounded-2xl p-6" style={{ height: '300px' }}>
      <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">
        🏆 Top 3 Meses con Más Atenciones
      </h3>
      <div className="space-y-3">
        {data.map((item, i) => (
          <div key={i} className={`flex items-center justify-between p-3 rounded-xl border ${styles[i].border} ${styles[i].bg}`}>
            <div className="flex items-center gap-3">
              <span className="text-2xl">{styles[i].emoji}</span>
              <div>
                <p className="font-semibold text-white">{item.mes}</p>
                <p className="text-xs text-gray-400">Mes {i + 1} en demanda</p>
              </div>
            </div>
            <div className="text-right">
              <p className={`text-2xl font-bold ${styles[i].text}`}>{item.total}</p>
              <p className="text-xs text-gray-500">atenciones</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
