// ══════════════════════════════════════
//   NAVIGATION
// ══════════════════════════════════════

const pageNames = {
  dashboard: 'Dashboard',
  marks: 'Marks',
  assignments: 'Assignments',
  attendance: 'Attendance',
  physical: 'Physical Activities',
  competitions: 'Competitions'
};

function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.getElementById('page-' + id).classList.add('active');
  document.querySelectorAll('.nav-item').forEach(n => {
    if (n.textContent.trim().toLowerCase().includes(pageNames[id].split(' ')[0].toLowerCase()))
      n.classList.add('active');
  });
  document.getElementById('topbar-title').textContent = pageNames[id];
  if (id === 'marks') renderMarks(1);
  if (id === 'assignments') renderAssignments();
  if (id === 'attendance') renderAttendance();
  if (id === 'physical') renderPhysical();
  if (id === 'competitions') renderCompetitions();
}

// ══════════════════════════════════════
//   CHART HELPERS
// ══════════════════════════════════════

let chartInstances = {};

function destroyChart(id) {
  if (chartInstances[id]) { chartInstances[id].destroy(); delete chartInstances[id]; }
}

function chartOpts(label) {
  return {
    responsive: true, maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#1a2236', borderColor: 'rgba(255,255,255,0.08)',
        borderWidth: 1, titleColor: '#e8edf5', bodyColor: '#8b9ab5', padding: 10,
      }
    },
    scales: {
      x: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#8b9ab5', font: { size: 11 } } },
      y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#8b9ab5', font: { size: 11 } } }
    }
  };
}

// ══════════════════════════════════════
//   APP INIT
// ══════════════════════════════════════

function initApp(uid) {
  renderDashboard();
}

window.addEventListener('load', () => {
  if (document.getElementById('app').style.display === 'block') renderDashboard();
});
