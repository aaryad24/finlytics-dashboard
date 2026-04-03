import React, { useEffect, useRef } from 'react';
import { Line, Pie } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, ArcElement } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, ArcElement);

const ChartsSection = ({ transactions }) => {
  // Prepare line chart data: last 7 days cumulative balance
  const getLineData = () => {
    const dates = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      dates.push(d.toISOString().slice(0, 10));
    }
    const dailyNet = new Array(7).fill(0);
    transactions.forEach(t => {
      const idx = dates.indexOf(t.date);
      if (idx !== -1) {
        dailyNet[idx] += t.type === 'income' ? t.amount : -t.amount;
      }
    });
    let cumulative = 0;
    const balanceData = dailyNet.map(net => { cumulative += net; return cumulative; });
    return {
      labels: dates.map(d => d.slice(5)),
      datasets: [
        {
          label: 'Balance ($)',
          data: balanceData,
          borderColor: '#22C55E',
          backgroundColor: 'rgba(34,197,94,0.1)',
          fill: true,
          tension: 0.3,
          pointBackgroundColor: '#22C55E',
          pointBorderColor: '#0F1722'
        }
      ]
    };
  };

  const getPieData = () => {
    const expenses = transactions.filter(t => t.type === 'expense');
    const catMap = new Map();
    expenses.forEach(e => {
      catMap.set(e.category, (catMap.get(e.category) || 0) + e.amount);
    });
    return {
      labels: Array.from(catMap.keys()),
      datasets: [
        {
          data: Array.from(catMap.values()),
          backgroundColor: ['#22C55E', '#3B82F6', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899', '#14B8A6'],
          borderWidth: 0
        }
      ]
    };
  };

  const lineOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { labels: { color: '#CBD5E1' } },
      tooltip: { mode: 'index' }
    },
    scales: {
      y: { grid: { color: '#1F2937' }, ticks: { color: '#9CA3AF' } },
      x: { ticks: { color: '#9CA3AF' } }
    }
  };

  const pieOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'bottom', labels: { color: '#CBD5E1' } }
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      <div className="glass-card p-4">
        <h3 className="font-semibold flex items-center gap-2">
          <i className="fas fa-chart-line text-green-400"></i> Balance Trend (Last 7 Days)
        </h3>
        <div className="h-64 mt-2">
          <Line data={getLineData()} options={lineOptions} />
        </div>
      </div>
      <div className="glass-card p-4">
        <h3 className="font-semibold flex items-center gap-2">
          <i className="fas fa-chart-pie text-green-400"></i> Spending by Category
        </h3>
        <div className="h-64 mt-2">
          <Pie data={getPieData()} options={pieOptions} />
        </div>
      </div>
    </div>
  );
};

export default ChartsSection;