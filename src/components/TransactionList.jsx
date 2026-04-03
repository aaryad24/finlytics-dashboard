import React, { useState } from 'react';

const TransactionList = ({ transactions, role, onEdit, onDelete }) => {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [sortBy, setSortBy] = useState('date-desc');

  const filtered = transactions.filter(t => {
    const matchSearch = t.description.toLowerCase().includes(search.toLowerCase()) ||
                        t.category.toLowerCase().includes(search.toLowerCase());
    const matchType = typeFilter === 'all' ? true : t.type === typeFilter;
    return matchSearch && matchType;
  });

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === 'date-asc') return new Date(a.date) - new Date(b.date);
    if (sortBy === 'date-desc') return new Date(b.date) - new Date(a.date);
    if (sortBy === 'amount-asc') return a.amount - b.amount;
    if (sortBy === 'amount-desc') return b.amount - a.amount;
    return 0;
  });

  const resetFilters = () => {
    setSearch('');
    setTypeFilter('all');
    setSortBy('date-desc');
  };

  return (
    <div className="glass-card p-5">
      <div className="flex flex-wrap justify-between items-center gap-3 mb-5">
        <h2 className="text-xl font-bold flex gap-2">
          <i className="fas fa-list"></i> Transactions
        </h2>
        {role === 'admin' && (
          <button onClick={() => onEdit(null)} className="btn-primary px-5 py-2 rounded-xl text-white flex items-center gap-2">
            <i className="fas fa-plus"></i> Add New
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-3 mb-5 bg-black/30 p-3 rounded-xl">
        <input
          type="text"
          placeholder="Search description / category"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 min-w-[150px] text-sm"
        />
        <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className="text-sm">
          <option value="all">All types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="text-sm">
          <option value="date-desc">Latest first</option>
          <option value="date-asc">Oldest first</option>
          <option value="amount-desc">Highest amount</option>
          <option value="amount-asc">Lowest amount</option>
        </select>
        <button onClick={resetFilters} className="text-xs text-gray-400 hover:text-green-400">
          Reset
        </button>
      </div>

      <div className="overflow-x-auto max-h-96 overflow-y-auto">
        <table className="w-full text-sm">
          <thead className="sticky top-0 bg-[#0F1722]">
            <tr className="text-left text-gray-300">
              <th className="p-3">Date</th>
              <th>Description</th>
              <th>Category</th>
              <th>Type</th>
              <th>Amount</th>
              {role === 'admin' && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {sorted.length === 0 ? (
              <tr>
                <td colSpan={role === 'admin' ? 6 : 5} className="text-center p-8 text-gray-500">
                  No transactions found. {role === 'admin' && 'Click + to add.'}
                </td>
              </tr>
            ) : (
              sorted.map(tx => (
                <tr key={tx.id} className="border-b border-gray-800 transaction-row">
                  <td className="p-3">{tx.date}</td>
                  <td className="p-3 font-medium">{tx.description}</td>
                  <td className="p-3"><span className="px-2 py-1 bg-gray-800 rounded-full text-xs">{tx.category}</span></td>
                  <td className="p-3">
                    {tx.type === 'income' ?
                      <span className="text-green-400"><i className="fas fa-arrow-up"></i> Income</span> :
                      <span className="text-red-400"><i className="fas fa-arrow-down"></i> Expense</span>
                    }
                  </td>
                  <td className={`p-3 font-semibold ${tx.type === 'income' ? 'text-green-400' : 'text-red-400'}`}>
                    ${tx.amount.toFixed(2)}
                  </td>
                  {role === 'admin' && (
                    <td className="p-3 space-x-3">
                      <button onClick={() => onEdit(tx)} className="text-blue-400 hover:text-green-300">
                        <i className="fas fa-edit"></i>
                      </button>
                      <button onClick={() => onDelete(tx.id)} className="text-red-400 hover:text-red-300">
                        <i className="fas fa-trash-alt"></i>
                      </button>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      <div className="text-right text-xs text-gray-500 mt-3">
        {sorted.length} of {transactions.length} transactions
      </div>
    </div>
  );
};

export default TransactionList;