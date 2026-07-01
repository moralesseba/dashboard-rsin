import { Scatter } from 'react-chartjs-2';
import {
  Chart as ChartJS, LinearScale, PointElement,
  LineElement, Tooltip, Legend,
} from 'chart.js';

ChartJS.register(LinearScale, PointElement, LineElement, Tooltip, Legend);

export default function TiempoSatisfaccionScatter({ data }) {
  const chartData = {
    datasets: [{
      label: 'Hospitales',
      data: data.map(d => ({ x: d.tiempoPromedio, y: d.satisfaccion, nombre: d.nombre })),
      backgroundColor: data.map(d => {
        if (d.tiempoPromedio <= 30 && d.satisfaccion >= 8.5) return 'rgba(0,255,150,0.85)';
        if (d.tiempoPromedio >= 45 && d.satisfaccion <= 7.5) return 'rgba(255,107,138,0.85)';
        return 'rgba(94,196,255,0.85)';
      }),
      borderColor: 'rgba(255,255,255,0.2)',
      borderWidth: 1,
      pointRadius: 10,
      pointHoverRadius: 14,
    }],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: 'rgba(10,10,30,0.9)',
        borderColor: 'rgba(94,196,255,0.3)',
        borderWidth: 1,
        titleColor: '#e0e0e0',
        bodyColor: '#8899bb',
        cornerRadius: 8,
        padding: 12,
        callbacks: {
          title: (items) => items[0].raw.nombre,
          label: (ctx) => [
            ` Tiempo: ${ctx.parsed.x} minutos`,
            ` Satisfacción: ${ctx.parsed.y} / 10`,
          ],
        },
      },
    },
    scales: {
      x: {
        grid: { color: 'rgba(94,196,255,0.05)' },
        ticks: { color: '#8899bb', font: { size: 11 } },
        title: {
          display: true,
          text: 'Tiempo promedio (minutos)',
          color: '#8899bb',
          font: { size: 12 },
        },
        min: 15,
        max: 60,
      },
      y: {
        grid: { color: 'rgba(94,196,255,0.05)' },
        ticks: { color: '#8899bb', font: { size: 11 } },
        title: {
          display: true,
          text: 'Satisfacción (1-10)',
          color: '#8899bb',
          font: { size: 12 },
        },
        min: 5,
        max: 10,
      },
    },
  };

  // Cuadrantes de referencia visual
  const cuadrantes = [
    { x: 20, y: 9.5, label: '✅ Eficiente y satisfactorio', color: 'rgba(0,255,150,0.6)' },
    { x: 50, y: 6.2, label: '❌ Lento e insatisfactorio',   color: 'rgba(255,107,138,0.6)' },
  ];

  return (
    <div className="neon-card rounded-2xl p-6" style={{ height: '360px' }}>
      <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-1">
        🔵 Tiempo vs Satisfacción — Correlación por Hospital
      </h3>
      <p className="text-xs text-gray-500 mb-3">
        <span className="text-green-400">●</span> Eficiente ·
        <span className="text-blue-400 ml-1">●</span> Promedio ·
        <span className="text-pink-400 ml-1">●</span> Crítico
      </p>
      <div style={{ height: 'calc(100% - 56px)' }}>
        <Scatter data={chartData} options={options} />
      </div>
    </div>
  );
}
