const MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

export function formatDueDate(dateStr) {
  if (typeof dateStr !== 'string' || !dateStr) return '—';
  const parts = dateStr.split('-');
  if (parts.length !== 3) return dateStr;
  const year = Number(parts[0]);
  const month = Number(parts[1]);
  const day = Number(parts[2]);
  const monthLabel = MONTHS[month - 1];
  if (!monthLabel || !Number.isInteger(year) || !Number.isInteger(day) || day < 1 || day > 31) {
    return dateStr;
  }
  return `${day} ${monthLabel} ${year}`;
}

export function formatDateTime(isoStr) {
  if (!isoStr) return '—';
  const date = new Date(isoStr);
  if (Number.isNaN(date.getTime())) return String(isoStr);
  const day = date.getDate();
  const month = MONTHS[date.getMonth()];
  const year = date.getFullYear();
  const hours = date.getHours();
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const period = hours >= 12 ? 'PM' : 'AM';
  const hour12 = hours % 12 || 12;
  return `${day} ${month} ${year}, ${hour12}:${minutes} ${period}`;
}

export function getMaxTaskNumber(tasks) {
  return tasks.reduce((max, task) => {
    const match = String(task?.id || '').match(/(\d+)$/);
    const num = match ? Number(match[1]) : 100;
    return Math.max(max, num);
  }, 100);
}

export function getTodayInputValue() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}
