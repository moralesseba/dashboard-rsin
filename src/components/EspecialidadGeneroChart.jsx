import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS, CategoryScale, LinearScale,
  BarElement, Title, Tooltip, Legend,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function EspecialidadGeneroChart({ data }) {
  const chartData = {
    labels: data.map(d => d.especialidad),
    datasets: [
      {
        label: 'Femenino',
        data: data.map(d => d.femenino),
        backgroundColor: 'rgba(255,107,138,0.75)',
        borderColor: 'rgba(255,107,138,1)',
        borderWidth: 2,
        borderRadius: { topLeft: 4, topRight: 4 },
        stack: 'genero',
      },
      {
        label: 'Masculino',
        data: data.map(d => d.masculino),
        backgroundColor: 'rgba(94,196,255,0.75)',
        borderColor: 'rgba(94,196,255,1)',
        borderWidth: 2,
        borderRadius: { topLeft: 4, topRight: 4 },
        stack: 'genero',
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: '#8899bb',
          font: { size: 12 },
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
          label: (ctx) => ` ${ctx.dataset.label}: ${ctx.parsed.y.toLocaleString('es-CL')} pacientes`,
        },
      },
    },
    scales: {
      x: {
        stacked: true,
        grid: { color: 'rgba(94,196,255,0.05)' },
        ticks: { color: '#8899bb', font: { size: 10 }, maxRotation: 30 },
      },
      y: {
        stacked: true,
        grid: { color: 'rgba(94,196,255,0.05)' },
        ticks: { color: '#8899bb', font: { size: 11 } },
        beginAtZero: true,
      },
    },
  };

  return (
    <div className="neon-card rounded-2xl p-6" style={{ height: '360px' }}>
      <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">
        ⚕️ Especialidades Consultadas por Género
      </h3>
      <div style={{ height: 'calc(100% - 40px)' }}>
        <Bar data={chartData} options={options} />
      </div>
    </div>
  );
}
