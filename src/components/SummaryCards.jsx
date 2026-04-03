import React from 'react';

const SummaryCards = ({ balance, totalIncome, totalExpense }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
      <div className="glass-card p-5">
        <div className="flex justify-between">
          <span className="text-gray-400">Total Balance</span>
          <i className="fas fa-coins text-green-400 text-xl"></i>
        </div>
        <p className="text-3xl font-bold mt-2">
          ${balance.toLocaleString(undefined, { minimumFractionDigits: 2 })}
        </p>
      </div>
      <div className="glass-card p-5">
        <div className="flex justify-between">
          <span className="text-gray-400">Income</span>
          <i className="fas fa-arrow-up text-green-500 text-xl"></i>
        </div>
        <p className="text-2xl font-bold text-green-400 mt-2">
          +${totalIncome.toLocaleString()}
        </p>
      </div>
      <div className="glass-card p-5">
        <div className="flex justify-between">
          <span className="text-gray-400">Expenses</span>
          <i className="fas fa-arrow-down text-red-400 text-xl"></i>
        </div>
        <p className="text-2xl font-bold text-red-400 mt-2">
          -${totalExpense.toLocaleString()}
        </p>
      </div>
    </div>
  );
};

export default SummaryCards;