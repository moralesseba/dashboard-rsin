import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

export default function TrendChart({ data }) {
  const chartData = {
    labels: data.map(d => d.mes),
    datasets: [
      {
        label: 'Atenciones',
        data: data.map(d => d.total),
        borderColor: 'rgba(94, 196, 255, 0.9)',
        backgroundColor: 'rgba(94, 196, 255, 0.1)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: 'rgba(184, 146, 255, 0.9)',
        pointBorderColor: 'rgba(10, 10, 30, 0.8)',
        pointBorderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 8,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { labels: { color: '#8899bb', font: { size: 12, weight: '500' } } },
      tooltip: {
        backgroundColor: 'rgba(10, 10, 30, 0.9)',
        borderColor: 'rgba(94, 196, 255, 0.3)',
        borderWidth: 1,
        titleColor: '#e0e0e0',
        bodyColor: '#8899bb',
        cornerRadius: 8,
        padding: 12,
      },
    },
    scales: {
      x: {
        grid: { color: 'rgba(94, 196, 255, 0.05)' },
        ticks: { color: '#8899bb', font: { size: 11 } },
      },
      y: {
        grid: { color: 'rgba(94, 196, 255, 0.05)' },
        ticks: { color: '#8899bb', font: { size: 11 } },
        beginAtZero: true,
      },
    },
    interaction: { intersect: false, mode: 'index' },
  };

  return (
    <div className="neon-card rounded-2xl p-6" style={{ height: '300px' }}>
      <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">
        📈 Evolución de Atenciones por Mes
      </h3>
      <div style={{ height: 'calc(100% - 40px)' }}>
        <Line data={chartData} options={options} />
      </div>
    </div>
  );
}
