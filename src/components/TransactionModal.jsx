import React, { useState, useEffect } from 'react';

const TransactionModal = ({ isOpen, onClose, onSave, editingTransaction }) => {
  const [form, setForm] = useState({
    description: '',
    amount: '',
    date: new Date().toISOString().slice(0, 10),
    type: 'expense',
    category: 'Food'
  });

  const expenseCategories = ['Food', 'Transport', 'Entertainment', 'Bills', 'Shopping', 'Health', 'Other'];
  const incomeCategories = ['Salary', 'Freelance', 'Investment', 'Gift', 'Bonus'];

  useEffect(() => {
    if (editingTransaction) {
      setForm({
        description: editingTransaction.description,
        amount: editingTransaction.amount,
        date: editingTransaction.date,
        type: editingTransaction.type,
        category: editingTransaction.category
      });
    } else {
      setForm({
        description: '',
        amount: '',
        date: new Date().toISOString().slice(0, 10),
        type: 'expense',
        category: 'Food'
      });
    }
  }, [editingTransaction, isOpen]);

  const handleSubmit = () => {
    if (!form.description || !form.amount || !form.date) {
      alert('Please fill all fields');
      return;
    }
    const amountNum = parseFloat(form.amount);
    if (isNaN(amountNum) || amountNum <= 0) {
      alert('Amount must be a positive number');
      return;
    }
    onSave({
      id: editingTransaction ? editingTransaction.id : Date.now().toString(),
      description: form.description,
      amount: amountNum,
      date: form.date,
      type: form.type,
      category: form.category
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="glass-card max-w-md w-full p-6" onClick={(e) => e.stopPropagation()}>
        <h3 className="text-xl font-bold mb-4">
          {editingTransaction ? 'Edit Transaction' : 'New Transaction'}
        </h3>
        <div className="space-y-3">
          <input
            placeholder="Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full"
          />
          <input
            type="number"
            placeholder="Amount"
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
            className="w-full"
          />
          <input
            type="date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            className="w-full"
          />
          <select
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value, category: e.target.value === 'income' ? 'Salary' : 'Food' })}
            className="w-full"
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="w-full"
          >
            {(form.type === 'expense' ? expenseCategories : incomeCategories).map(cat => (
              <option key={cat}>{cat}</option>
            ))}
          </select>
        </div>
        <div className="flex justify-end gap-3 mt-6">
          <button onClick={onClose} className="btn-outline px-4 py-2 rounded-lg">Cancel</button>
          <button onClick={handleSubmit} className="btn-primary px-5 py-2 rounded-lg text-white">Save</button>
        </div>
      </div>
    </div>
  );
};

export default TransactionModal;