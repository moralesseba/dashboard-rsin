import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS, CategoryScale, LinearScale,
  BarElement, Title, Tooltip, Legend,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function AgeHistogram({ data }) {
  const chartData = {
    labels: data.map(d => `${d.rango}\n${d.etiqueta}`),
    datasets: [{
      label: 'Pacientes',
      data: data.map(d => d.total),
      backgroundColor: [
        'rgba(94,196,255,0.7)',
        'rgba(130,180,255,0.7)',
        'rgba(184,146,255,0.7)',
        'rgba(220,130,255,0.7)',
        'rgba(255,107,138,0.7)',
        'rgba(255,160,100,0.7)',
      ],
      borderColor: [
        'rgba(94,196,255,1)',
        'rgba(130,180,255,1)',
        'rgba(184,146,255,1)',
        'rgba(220,130,255,1)',
        'rgba(255,107,138,1)',
        'rgba(255,160,100,1)',
      ],
      borderWidth: 2,
      borderRadius: 8,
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
          title: (items) => {
            const d = data[items[0].dataIndex];
            return `Edad ${d.rango} (${d.etiqueta})`;
          },
          label: (ctx) => `${ctx.parsed.y.toLocaleString('es-CL')} pacientes`,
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
        beginAtZero: true,
      },
    },
  };

  return (
    <div className="neon-card rounded-2xl p-6" style={{ height: '300px' }}>
      <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">
        📊 Distribución por Rango Etario
      </h3>
      <div style={{ height: 'calc(100% - 40px)' }}>
        <Bar data={chartData} options={options} />
      </div>
    </div>
  );
}
