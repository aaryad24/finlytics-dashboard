export const parseCSV = (csvText) => {
  const lines = csvText.trim().split(/\r?\n/);
  if (lines.length < 2) return [];
  const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
  const required = ['date', 'description', 'amount', 'type', 'category'];
  const hasAll = required.every(r => headers.includes(r));
  if (!hasAll) return [];

  const transactions = [];
  for (let i = 1; i < lines.length; i++) {
    const values = lines[i].split(',').map(v => v.trim());
    if (values.length < 5) continue;
    const obj = {};
    headers.forEach((h, idx) => { obj[h] = values[idx]; });
    const amountNum = parseFloat(obj.amount);
    if (!isNaN(amountNum) && (obj.type === 'income' || obj.type === 'expense')) {
      transactions.push({
        id: Date.now() + i + Math.random(),
        date: obj.date,
        description: obj.description,
        amount: amountNum,
        type: obj.type,
        category: obj.category
      });
    }
  }
  return transactions;
};

export const exportToCSV = (transactions) => {
  const headers = ['Date', 'Description', 'Category', 'Type', 'Amount'];
  const rows = transactions.map(t => [t.date, t.description, t.category, t.type, t.amount]);
  const csvContent = [headers, ...rows].map(row => row.join(',')).join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `finance_export_${new Date().toISOString().slice(0,10)}.csv`;
  link.click();
};