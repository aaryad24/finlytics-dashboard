import React from 'react';

const Insights = ({ insights }) => {
  return (
    <div className="glass-card p-5 mb-8 border-l-4 border-green-500">
      <h3 className="text-xl font-bold flex gap-2">
        <i className="fas fa-chart-simple text-green-400"></i> Smart Insights
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-3 text-sm">
        <div className="bg-black/30 p-3 rounded-xl">
          <i className="fas fa-tag mr-2 text-green-400"></i>
          <strong>Highest spend:</strong> {insights.topCategory.name} (${insights.topCategory.amount.toFixed(2)})
        </div>
        <div className="bg-black/30 p-3 rounded-xl">
          <i className="fas fa-calendar mr-2 text-green-400"></i>
          <strong>Monthly change:</strong> {insights.percentChange > 0 ? `↑ ${insights.percentChange}%` : `↓ ${Math.abs(insights.percentChange)}%`} vs last month
        </div>
        <div className="bg-black/30 p-3 rounded-xl">
          <i className="fas fa-wallet mr-2 text-green-400"></i>
          <strong>This month expenses:</strong> ${insights.currentMonthExp.toFixed(2)} {insights.currentMonthExp > insights.prevMonthExp ? '🔺 higher' : '🔻 lower'}
        </div>
      </div>
    </div>
  );
};

export default Insights;