export const getInsights = (transactions) => {
  const expenses = transactions.filter(t => t.type === 'expense');
  const categoryMap = new Map();
  expenses.forEach(e => {
    categoryMap.set(e.category, (categoryMap.get(e.category) || 0) + e.amount);
  });
  let topCategory = { name: 'None', amount: 0 };
  for (let [name, amount] of categoryMap.entries()) {
    if (amount > topCategory.amount) topCategory = { name, amount };
  }

  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();
  let prevMonth = currentMonth === 0 ? 11 : currentMonth - 1;
  let prevYear = currentMonth === 0 ? currentYear - 1 : currentYear;

  const currentMonthExp = expenses.filter(e => {
    const d = new Date(e.date);
    return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
  }).reduce((s, e) => s + e.amount, 0);

  const prevMonthExp = expenses.filter(e => {
    const d = new Date(e.date);
    return d.getMonth() === prevMonth && d.getFullYear() === prevYear;
  }).reduce((s, e) => s + e.amount, 0);

  const percentChange = prevMonthExp === 0 ? (currentMonthExp > 0 ? 100 : 0) : ((currentMonthExp - prevMonthExp) / prevMonthExp * 100);

  return {
    topCategory,
    currentMonthExp,
    prevMonthExp,
    percentChange: percentChange.toFixed(1)
  };
};