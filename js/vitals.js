/**
 * SmartCare AI - Vitals Tracker & Health Analytics Dashboard
 */

export class VitalsTracker {
  constructor(appState) {
    this.appState = appState;
    this.chartInstance = null;

    this.init();
  }

  init() {
    this.initVitalsChart();
    this.bindEvents();
  }

  bindEvents() {
    document.getElementById('btn-add-vitals')?.addEventListener('click', () => {
      const bpSys = parseInt(document.getElementById('vital-sys')?.value || '120');
      const bpDia = parseInt(document.getElementById('vital-dia')?.value || '80');
      const hr = parseInt(document.getElementById('vital-hr')?.value || '72');
      const glucose = parseInt(document.getElementById('vital-glucose')?.value || '95');

      this.updateVitalsDisplay(bpSys, bpDia, hr, glucose);
    });
  }

  initVitalsChart() {
    const ctx = document.getElementById('vitals-chart-canvas')?.getContext('2d');
    if (!ctx || typeof Chart === 'undefined') return;

    this.chartInstance = new Chart(ctx, {
      type: 'line',
      data: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [
          {
            label: 'Systolic BP (mmHg)',
            data: [118, 122, 120, 125, 121, 119, 120],
            borderColor: '#ef4444',
            backgroundColor: 'rgba(239, 68, 68, 0.1)',
            tension: 0.35,
            fill: true
          },
          {
            label: 'Blood Glucose (mg/dL)',
            data: [92, 98, 95, 102, 94, 91, 95],
            borderColor: '#06b6d4',
            backgroundColor: 'rgba(6, 182, 212, 0.1)',
            tension: 0.35,
            fill: true
          },
          {
            label: 'Heart Rate (bpm)',
            data: [70, 74, 72, 78, 73, 69, 72],
            borderColor: '#10b981',
            backgroundColor: 'rgba(16, 185, 129, 0.1)',
            tension: 0.35,
            fill: true
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            labels: {
              color: '#94a3b8',
              font: { family: 'Inter' }
            }
          }
        },
        scales: {
          x: {
            ticks: { color: '#94a3b8' },
            grid: { color: 'rgba(255,255,255,0.05)' }
          },
          y: {
            ticks: { color: '#94a3b8' },
            grid: { color: 'rgba(255,255,255,0.05)' }
          }
        }
      }
    });
  }

  updateVitalsDisplay(sys, dia, hr, glucose) {
    // Update summary values
    const bpElem = document.getElementById('val-bp');
    const hrElem = document.getElementById('val-hr');
    const glucElem = document.getElementById('val-glucose');

    if (bpElem) bpElem.innerText = `${sys}/${dia}`;
    if (hrElem) hrElem.innerText = `${hr} bpm`;
    if (glucElem) glucElem.innerText = `${glucose} mg/dL`;

    // Append to chart
    if (this.chartInstance) {
      const labels = this.chartInstance.data.labels;
      labels.shift();
      labels.push('Today');

      this.chartInstance.data.datasets[0].data.shift();
      this.chartInstance.data.datasets[0].data.push(sys);

      this.chartInstance.data.datasets[1].data.shift();
      this.chartInstance.data.datasets[1].data.push(glucose);

      this.chartInstance.data.datasets[2].data.shift();
      this.chartInstance.data.datasets[2].data.push(hr);

      this.chartInstance.update();
    }
  }
}
