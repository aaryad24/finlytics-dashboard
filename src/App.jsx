import React, { useState, useEffect } from 'react';
import { useTransactions } from './hooks/useTransactions';
import { getInsights } from './utils/insightsUtils';
import { parseCSV, exportToCSV } from './utils/csvUtils';
import SummaryCards from './components/SummaryCards';
import ChartsSection from './components/ChartsSection';
import Insights from './components/Insights';
import TransactionList from './components/TransactionList';
import TransactionModal from './components/TransactionModal';
import DragDropUpload from './components/DragDropUpload';
import RoleToggle from './components/RoleToggle';

function App() {
  const { transactions, dispatch } = useTransactions();
  const [role, setRole] = useState(localStorage.getItem('fin_role') || 'admin');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTx, setEditingTx] = useState(null);

  useEffect(() => {
    localStorage.setItem('fin_role', role);
  }, [role]);

  const totalIncome = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const totalExpense = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const balance = totalIncome - totalExpense;
  const insights = getInsights(transactions);

  const handleAddEdit = (tx) => {
    if (tx.id && transactions.find(t => t.id === tx.id)) {
      dispatch({ type: 'EDIT', payload: tx });
    } else {
      dispatch({ type: 'ADD', payload: tx });
    }
    setIsModalOpen(false);
    setEditingTx(null);
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this transaction?')) {
      dispatch({ type: 'DELETE', payload: id });
    }
  };

  const handleImportCSV = (csvText) => {
    const newTransactions = parseCSV(csvText);
    if (newTransactions.length) {
      newTransactions.forEach(tx => dispatch({ type: 'ADD', payload: tx }));
      alert(`Imported ${newTransactions.length} transactions`);
    } else {
      alert('Invalid CSV format. Required columns: date,description,amount,type,category');
    }
  };

  const handleResetSample = () => {
    const sample = [
      { id: '1', date: '2026-03-28', description: 'Grocery Store', amount: 84.50, type: 'expense', category: 'Food' },
      { id: '2', date: '2026-03-29', description: 'Freelance Payment', amount: 450.00, type: 'income', category: 'Freelance' },
      { id: '3', date: '2026-03-30', description: 'Netflix', amount: 15.99, type: 'expense', category: 'Entertainment' },
      { id: '4', date: '2026-03-31', description: 'Uber Ride', amount: 22.30, type: 'expense', category: 'Transport' },
      { id: '5', date: '2026-04-01', description: 'Salary March', amount: 3200.00, type: 'income', category: 'Salary' },
      { id: '6', date: '2026-04-01', description: 'Electric Bill', amount: 95.00, type: 'expense', category: 'Bills' },
      { id: '7', date: '2026-04-02', description: 'Coffee Shop', amount: 8.75, type: 'expense', category: 'Food' },
      { id: '8', date: '2026-04-02', description: 'Dividend', amount: 120.00, type: 'income', category: 'Investment' },
      { id: '9', date: '2026-04-03', description: 'Headphones', amount: 79.99, type: 'expense', category: 'Shopping' },
      { id: '10', date: '2026-03-27', description: 'Gym Membership', amount: 45.00, type: 'expense', category: 'Health' }
    ];
    dispatch({ type: 'SET', payload: sample });
  };

  const openAddModal = () => {
    if (role !== 'admin') return;
    setEditingTx(null);
    setIsModalOpen(true);
  };

  const openEditModal = (tx) => {
    if (role !== 'admin') return;
    setEditingTx(tx);
    setIsModalOpen(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-5 py-6 md:py-8">
      {/* Header */}
      <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
            Finlytics
          </h1>
          <p className="text-gray-400 text-sm mt-1">Intelligent finance cockpit</p>
        </div>
        <div className="flex flex-wrap gap-3 items-center">
          <RoleToggle role={role} setRole={setRole} />
          {role === 'admin' && (
            <>
              <button onClick={handleResetSample} className="btn-outline px-4 py-2 rounded-xl text-sm flex items-center gap-2">
                <i className="fas fa-database"></i> Reset Sample
              </button>
              <button onClick={() => exportToCSV(transactions)} className="btn-outline px-4 py-2 rounded-xl text-sm flex items-center gap-2">
                <i className="fas fa-download"></i> Export CSV
              </button>
            </>
          )}
        </div>
      </div>

      {/* Summary Cards */}
      <SummaryCards balance={balance} totalIncome={totalIncome} totalExpense={totalExpense} />

      {/* Charts */}
      <ChartsSection transactions={transactions} />

      {/* Insights */}
      <Insights insights={insights} />

      {/* Drag & Drop (admin only) */}
      <DragDropUpload onImport={handleImportCSV} role={role} />

      {/* Transaction List */}
      <TransactionList
        transactions={transactions}
        role={role}
        onEdit={openEditModal}
        onDelete={handleDelete}
      />

      {/* Modal for Add/Edit */}
      <TransactionModal
        isOpen={isModalOpen}
        onClose={() => { setIsModalOpen(false); setEditingTx(null); }}
        onSave={handleAddEdit}
        editingTransaction={editingTx}
      />
    </div>
  );
}

export default App;