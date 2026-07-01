import { Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS, ArcElement, Tooltip, Legend,
} from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

export default function GenderChart({ data }) {
  const total = data.reduce((s, d) => s + d.total, 0);

  const chartData = {
    labels: data.map(d => d.genero),
    datasets: [{
      data: data.map(d => d.total),
      backgroundColor: [
        'rgba(255,107,138,0.8)',
        'rgba(94,196,255,0.8)',
        'rgba(184,146,255,0.8)',
      ],
      borderColor: [
        'rgba(255,107,138,1)',
        'rgba(94,196,255,1)',
        'rgba(184,146,255,1)',
      ],
      borderWidth: 2,
      hoverOffset: 8,
    }],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '65%',
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: '#8899bb',
          font: { size: 12 },
          padding: 16,
          usePointStyle: true,
          pointStyleWidth: 10,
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
          label: (ctx) => {
            const pct = ((ctx.parsed / total) * 100).toFixed(1);
            return ` ${ctx.parsed.toLocaleString('es-CL')} pacientes (${pct}%)`;
          },
        },
      },
    },
  };

  return (
    <div className="neon-card rounded-2xl p-6" style={{ height: '300px' }}>
      <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">
        🚻 Distribución por Género
      </h3>
      <div style={{ height: 'calc(100% - 36px)' }}>
        <Doughnut data={chartData} options={options} />
      </div>
    </div>
  );
}
