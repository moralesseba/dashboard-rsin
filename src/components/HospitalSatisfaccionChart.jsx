import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS, CategoryScale, LinearScale,
  BarElement, Title, Tooltip, Legend,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function HospitalSatisfaccionChart({ data }) {
  const promedio = parseFloat(
    (data.reduce((s, d) => s + d.satisfaccion, 0) / data.length).toFixed(1)
  );

  const chartData = {
    labels: data.map(d => d.nombreCorto),
    datasets: [
      {
        label: 'Satisfacción (1-10)',
        data: data.map(d => d.satisfaccion),
        backgroundColor: data.map(d =>
          d.satisfaccion >= 8.5
            ? 'rgba(0,255,150,0.75)'
            : d.satisfaccion >= 7.5
              ? 'rgba(94,196,255,0.75)'
              : 'rgba(255,107,138,0.75)'
        ),
        borderColor: data.map(d =>
          d.satisfaccion >= 8.5
            ? 'rgba(0,255,150,1)'
            : d.satisfaccion >= 7.5
              ? 'rgba(94,196,255,1)'
              : 'rgba(255,107,138,1)'
        ),
        borderWidth: 2,
        borderRadius: 8,
      },
      {
        label: `Promedio (${promedio})`,
        data: data.map(() => promedio),
        type: 'line',
        borderColor: 'rgba(255,200,80,0.8)',
        borderWidth: 2,
        borderDash: [6, 4],
        pointRadius: 0,
        fill: false,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          color: '#8899bb',
          font: { size: 11 },
          usePointStyle: true,
        },
      },
      tooltip: {
        backgroundColor: 'rgba(10,10,30,0.9)',
        borderColor: 'rgba(94,196,255,0.3)',
        borderWidth: 1,
        titleColor: '#e0e0e0',
        bodyColor: '#8899bb',
        cornerRadius: 8,
        padding: 12,
        callbacks: {
          label: (ctx) => ` Satisfacción: ${ctx.parsed.y} / 10`,
        },
      },
    },
    scales: {
      x: {
        grid: { color: 'rgba(94,196,255,0.05)' },
        ticks: { color: '#8899bb', font: { size: 11 } },
      },
      y: {
        grid: { color: 'rgba(94,196,255,0.05)' },
        ticks: { color: '#8899bb', font: { size: 11 } },
        min: 5,
        max: 10,
        title: {
          display: true,
          text: 'Satisfacción (1-10)',
          color: '#8899bb',
          font: { size: 11 },
        },
      },
    },
  };

  return (
    <div className="neon-card rounded-2xl p-6" style={{ height: '320px' }}>
      <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">
        ⭐ Satisfacción de Pacientes por Hospital
        <span className="ml-2 text-xs normal-case font-normal">
          <span className="text-green-400">Verde ≥8.5</span>
          {' · '}
          <span className="text-blue-400">Azul ≥7.5</span>
          {' · '}
          <span className="text-pink-400">Rojo &lt;7.5</span>
        </span>
      </h3>
      <div style={{ height: 'calc(100% - 40px)' }}>
        <Bar data={chartData} options={options} />
      </div>
    </div>
  );
}
