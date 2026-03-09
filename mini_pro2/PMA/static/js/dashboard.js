// ══════════════════════════════════════
//   DASHBOARD
// ══════════════════════════════════════

function renderDashboard() {
  setTimeout(() => {
    destroyChart('dashTrend');
    destroyChart('dashRadar');

    chartInstances['dashTrend'] = new Chart(document.getElementById('dashTrendChart'), {
      type: 'line',
      data: {
        labels: ['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4', 'Sem 5'],
        datasets: [{
          label: 'GPA',
          data: [7.8, 8.1, 8.4, 8.6, 8.9],
          borderColor: '#4f8ef7',
          backgroundColor: 'rgba(79,142,247,0.1)',
          borderWidth: 2.5,
          tension: 0.4,
          fill: true,
          pointBackgroundColor: '#4f8ef7',
          pointRadius: 5,
        }]
      },
      options: chartOpts('GPA')
    });

    chartInstances['dashRadar'] = new Chart(document.getElementById('dashRadarChart'), {
      type: 'radar',
      data: {
        labels: ['Maths', 'Physics', 'Chemistry', 'English', 'CS'],
        datasets: [{
          label: 'Score %',
          data: [85, 78, 88, 72, 92],
          backgroundColor: 'rgba(124,92,252,0.2)',
          borderColor: '#7c5cfc',
          pointBackgroundColor: '#7c5cfc',
          borderWidth: 2,
        }]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          r: {
            ticks: { color: '#5a6a82', font: { size: 10 }, backdropColor: 'transparent' },
            grid: { color: 'rgba(255,255,255,0.06)' },
            pointLabels: { color: '#8b9ab5', font: { size: 11 } },
            suggestedMin: 0, suggestedMax: 100,
          }
        }
      }
    });
  }, 100);
}
fetch("http://127.0.0.1:5000/students")
.then(response => response.json())
.then(data => {
    let list = document.getElementById("studentList");

    data.forEach(student => {
        let li = document.createElement("li");
        li.innerText = student.name + " - " + student.roll_no;
        list.appendChild(li);
    });
});