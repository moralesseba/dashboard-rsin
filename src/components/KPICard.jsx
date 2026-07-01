export default function KPICard({ icon, label, value, subtext, color = 'blue' }) {
  const borderMap = {
    blue: 'border-blue-400/30',
    purple: 'border-purple-400/30',
    pink: 'border-pink-400/30',
    green: 'border-green-400/30',
    gold: 'border-yellow-400/30',
  };

  const valueStyleMap = {
    blue: { background: 'linear-gradient(135deg, #00d2ff, #667eea)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' },
    purple: { background: 'linear-gradient(135deg, #b892ff, #667eea)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' },
    pink: { background: 'linear-gradient(135deg, #ff6b8a, #b892ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' },
    green: { background: 'linear-gradient(135deg, #00ff96, #00d2ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' },
    gold: { background: 'linear-gradient(135deg, #f6d365, #fda085)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' },
  };

  return (
    <div className={`neon-card rounded-2xl p-6 border ${borderMap[color]}`}>
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <p className="kpi-label">{label}</p>
          <p className="kpi-number" style={valueStyleMap[color]}>{value}</p>
          {subtext && <p className="text-sm text-gray-500 mt-1">{subtext}</p>}
        </div>
        <div className="kpi-icon ml-2">{icon}</div>
      </div>
    </div>
  );
}
