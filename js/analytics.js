/**
 * SmartCare AI - Phase 10 Health Analytics Dashboard
 */

export class AnalyticsModule {
  constructor(appState) {
    this.appState = appState;
    this.chartBp = null;
    this.chartWater = null;

    this.init();
  }

  init() {
    this.initCharts();
    this.bindEvents();
  }

  bindEvents() {
    document.getElementById('vitals-log-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const sys = parseFloat(document.getElementById('vital-input-sys').value);
      const glucose = parseFloat(document.getElementById('vital-input-glucose').value);
      const water = parseFloat(document.getElementById('vital-input-water').value);
      const sleep = parseFloat(document.getElementById('vital-input-sleep').value);

      this.updateVitalsCharts(sys, glucose, water, sleep);
      this.appState.showToast('Vitals logged and analytics trends updated!', 'success');
    });
  }

  updateVitalsCharts(sys, glucose, water, sleep) {
    if (this.chartBp) {
      const labels = this.chartBp.data.labels;
      labels.shift();
      labels.push('Today');

      this.chartBp.data.datasets[0].data.shift();
      this.chartBp.data.datasets[0].data.push(sys);

      this.chartBp.data.datasets[1].data.shift();
      this.chartBp.data.datasets[1].data.push(glucose);

      this.chartBp.update();
    }

    if (this.chartWater) {
      const labels = this.chartWater.data.labels;
      labels.shift();
      labels.push('Today');

      this.chartWater.data.datasets[0].data.shift();
      this.chartWater.data.datasets[0].data.push(water);

      this.chartWater.data.datasets[1].data.shift();
      this.chartWater.data.datasets[1].data.push(sleep);

      this.chartWater.update();
    }
  }

  initCharts() {
    // 1. Blood Pressure & Glucose Chart
    const ctxBp = document.getElementById('analytics-bp-canvas')?.getContext('2d');
    if (ctxBp && typeof Chart !== 'undefined') {
      this.chartBp = new Chart(ctxBp, {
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
              label: 'Fasting Glucose (mg/dL)',
              data: [92, 98, 95, 102, 94, 91, 95],
              borderColor: '#06b6d4',
              backgroundColor: 'rgba(6, 182, 212, 0.1)',
              tension: 0.35,
              fill: true
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { labels: { color: '#94a3b8' } } },
          scales: {
            x: { ticks: { color: '#94a3b8' }, grid: { color: 'rgba(255,255,255,0.05)' } },
            y: { ticks: { color: '#94a3b8' }, grid: { color: 'rgba(255,255,255,0.05)' } }
          }
        }
      });
    }

    // 2. Water & Sleep Chart
    const ctxWater = document.getElementById('analytics-water-canvas')?.getContext('2d');
    if (ctxWater && typeof Chart !== 'undefined') {
      this.chartWater = new Chart(ctxWater, {
        type: 'bar',
        data: {
          labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
          datasets: [
            {
              label: 'Daily Water Intake (Liters)',
              data: [2.5, 2.8, 3.0, 2.4, 2.9, 3.2, 2.7],
              backgroundColor: '#06b6d4',
              borderRadius: 6
            },
            {
              label: 'Sleep Duration (Hours)',
              data: [7.5, 7.0, 8.0, 6.5, 7.5, 8.5, 8.0],
              backgroundColor: '#10b981',
              borderRadius: 6
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { labels: { color: '#94a3b8' } } },
          scales: {
            x: { ticks: { color: '#94a3b8' }, grid: { color: 'rgba(255,255,255,0.05)' } },
            y: { ticks: { color: '#94a3b8' }, grid: { color: 'rgba(255,255,255,0.05)' } }
          }
        }
      });
    }
  }
}
