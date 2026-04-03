import { useReducer, useEffect } from 'react';

const sampleTransactions = [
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

const loadInitial = () => {
  const stored = localStorage.getItem('fin_transactions');
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (e) {
      return sampleTransactions;
    }
  }
  return sampleTransactions;
};

const txReducer = (state, action) => {
  let newState;
  switch (action.type) {
    case 'SET':
      newState = action.payload;
      break;
    case 'ADD':
      newState = [action.payload, ...state];
      break;
    case 'EDIT':
      newState = state.map(t => t.id === action.payload.id ? action.payload : t);
      break;
    case 'DELETE':
      newState = state.filter(t => t.id !== action.payload);
      break;
    default:
      newState = state;
  }
  localStorage.setItem('fin_transactions', JSON.stringify(newState));
  return newState;
};

export const useTransactions = () => {
  const [transactions, dispatch] = useReducer(txReducer, [], loadInitial);

  useEffect(() => {
    // initial load already handled by reducer's initializer
  }, []);

  return { transactions, dispatch };
};