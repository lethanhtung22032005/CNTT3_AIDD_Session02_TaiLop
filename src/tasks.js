const tasks = [
  { id: 'T1', title: 'Gửi báo cáo tuần', due: '2026-12-06', done: false },
  { id: 'T2', title: 'Họp nhóm', due: '2026-12-07', done: false },
  { id: 'T3', title: 'Duyệt giao diện', due: '2026-12-06', done: true },
];
function markDone(list, id) {
  return list.map(t => (t.id === id ? { ...t, done: true } : t));
}
function addTask(list, title, due) {
  if (typeof title !== 'string' || title.trim().length === 0) {
    throw new Error('Tiêu đề phải là chuỗi khác rỗng');
  }
  const trimmed = title.trim();
  if (trimmed.length > 60) {
    throw new Error('Tiêu đề tối đa 60 ký tự');
  }
  let dueOk = false;
  if (due === null) {
    dueOk = true;
  } else if (typeof due === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(due)) {
    const [y, m, d] = due.split('-').map(Number);
    const dt = new Date(0);
    dt.setUTCFullYear(y, m - 1, d);
    dt.setUTCHours(0, 0, 0, 0);
    dueOk = dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
  }
  if (!dueOk) {
    throw new Error('Hạn phải là null hoặc ngày có thật dạng YYYY-MM-DD');
  }
  const maxId = list.reduce((max, t) => {
    const n = Number(String(t.id).slice(1));
    return Number.isInteger(n) && n > max ? n : max;
  }, 0);
  return [...list, { id: 'T' + (maxId + 1), title: trimmed, due: due, done: false }];
}
module.exports = { tasks, markDone, addTask };
