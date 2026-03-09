// ══════════════════════════════════════
//   ASSIGNMENTS
// ══════════════════════════════════════

const assignData = [
  { subject: 'Mathematics', title: 'Integration Problems', due: '2026-02-20', submitted: '2026-02-19', score: 18, max: 20, status: 'submitted' },
  { subject: 'Physics', title: 'Wave Optics Lab Report', due: '2026-03-10', submitted: null, score: null, max: 20, status: 'pending' },
  { subject: 'Chemistry', title: 'Organic Reactions Essay', due: '2026-03-08', submitted: null, score: null, max: 20, status: 'overdue' },
  { subject: 'Computer Sci', title: 'Data Structures Project', due: '2026-02-28', submitted: '2026-02-26', score: 19, max: 20, status: 'submitted' },
  { subject: 'English', title: 'Literary Analysis', due: '2026-02-15', submitted: '2026-02-14', score: 16, max: 20, status: 'submitted' },
  { subject: 'Mathematics', title: 'Probability Problems', due: '2026-03-15', submitted: null, score: null, max: 20, status: 'pending' },
  { subject: 'Physics', title: 'Mechanics Numericals', due: '2026-02-10', submitted: '2026-02-09', score: 17, max: 20, status: 'submitted' },
  { subject: 'Chemistry', title: 'Titration Report', due: '2026-02-22', submitted: '2026-02-21', score: 18, max: 20, status: 'submitted' },
  { subject: 'Computer Sci', title: 'Algorithm Analysis', due: '2026-03-20', submitted: null, score: null, max: 20, status: 'pending' },
  { subject: 'English', title: 'Creative Writing', due: '2026-02-25', submitted: '2026-02-24', score: 15, max: 20, status: 'submitted' },
  { subject: 'Mathematics', title: 'Calculus Test', due: '2026-02-05', submitted: '2026-02-05', score: 19, max: 20, status: 'submitted' },
  { subject: 'Physics', title: 'Thermodynamics', due: '2026-02-18', submitted: '2026-02-17', score: 16, max: 20, status: 'submitted' },
];

function renderAssignments() {
  const tbody = document.getElementById('assign-tbody');
  tbody.innerHTML = assignData.map(a => `
    <tr>
      <td class="td-subject">${a.subject}</td>
      <td>${a.title}</td>
      <td>${a.due}</td>
      <td>${a.submitted || '—'}</td>
      <td>${a.score !== null ? `${a.score}/${a.max}` : '—'}</td>
      <td><span class="badge ${a.status === 'submitted' ? 'badge-green' : a.status === 'pending' ? 'badge-yellow' : 'badge-red'}">${a.status}</span></td>
    </tr>
  `).join('');

  const subjects = ['Mathematics', 'Physics', 'Chemistry', 'English', 'Computer Sci'];
  const barsEl = document.getElementById('assign-subject-bars');
  barsEl.innerHTML = subjects.map(s => {
    const total = assignData.filter(a => a.subject === s).length;
    const submitted = assignData.filter(a => a.subject === s && a.status === 'submitted').length;
    const pct = total ? Math.round(submitted / total * 100) : 0;
    return `<div>
      <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:6px">
        <span class="fw-700">${s}</span>
        <span class="text-muted">${submitted}/${total}</span>
      </div>
      <div class="progress-wrap">
        <div class="progress-bar" style="width:${pct}%;background:linear-gradient(90deg,var(--accent),var(--accent2))"></div>
      </div>
    </div>`;
  }).join('');

  setTimeout(() => {
    destroyChart('assignPie');
    const submitted = assignData.filter(a => a.status === 'submitted').length;
    const pending = assignData.filter(a => a.status === 'pending').length;
    const overdue = assignData.filter(a => a.status === 'overdue').length;
    chartInstances['assignPie'] = new Chart(document.getElementById('assignPieChart'), {
      type: 'doughnut',
      data: {
        labels: ['Submitted', 'Pending', 'Overdue'],
        datasets: [{ data: [submitted, pending, overdue], backgroundColor: ['#22c55e', '#f59e0b', '#ef4444'], borderWidth: 0, hoverOffset: 6 }]
      },
      options: {
        responsive: true, maintainAspectRatio: false, cutout: '65%',
        plugins: { legend: { position: 'bottom', labels: { color: '#8b9ab5', font: { size: 11 }, padding: 16 } } }
      }
    });
  }, 100);
}
