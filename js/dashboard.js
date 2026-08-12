/**
 * SmartCare AI - Main Dashboard Module (Phase 2)
 */

import { Storage } from './storage.js';

export class DashboardModule {
  constructor(appState) {
    this.appState = appState;

    this.init();
  }

  init() {
    this.renderDashboard();
    this.bindEvents();
  }

  renderDashboard() {
    const user = Storage.getUser();
    const predictions = Storage.getPredictions();
    const reports = Storage.getReports();
    const reminders = Storage.getReminders();

    // Welcome Greeting
    const welcomeElem = document.getElementById('dash-user-welcome');
    if (welcomeElem && user) {
      welcomeElem.innerText = `Welcome back, ${user.name}`;
    }

    // Health Score
    const scoreElem = document.getElementById('dash-health-score');
    if (scoreElem && user) {
      scoreElem.innerText = `${user.healthScore} / 100`;
    }

    // Reports Count
    const repCountElem = document.getElementById('dash-reports-count');
    if (repCountElem) {
      repCountElem.innerText = `${reports.length + 1} Uploaded`;
    }

    // Reminders Count
    const remCountElem = document.getElementById('dash-reminders-count');
    if (remCountElem) {
      remCountElem.innerText = `${reminders.length} Today`;
    }

    // Recent Predictions
    const predListElem = document.getElementById('dash-predictions-list');
    if (predListElem) {
      if (predictions.length === 0) {
        predListElem.innerHTML = `<span class="text-muted" style="font-size:0.85rem;">No recent predictions logged.</span>`;
      } else {
        predListElem.innerHTML = predictions.slice(0, 3).map(p => `
          <div style="display:flex; justify-content:space-between; align-items:center; padding:0.5rem 0; border-bottom:1px solid var(--border-glass); font-size:0.85rem;">
            <div>
              <strong>${p.condition}</strong>
              <div style="font-size:0.75rem; color:var(--text-muted);">${p.date} • ${p.specialist}</div>
            </div>
            <span class="badge badge-info">${p.confidence}% Match</span>
          </div>
        `).join('');
      }
    }

    // Today's Reminders
    const remListElem = document.getElementById('dash-reminders-list');
    if (remListElem) {
      remListElem.innerHTML = reminders.map(r => `
        <div style="display:flex; justify-content:space-between; align-items:center; padding:0.5rem 0; border-bottom:1px solid var(--border-glass); font-size:0.85rem;">
          <div>
            <strong>${r.name}</strong>
            <div style="font-size:0.75rem; color:var(--text-muted);">${r.time} (${r.frequency})</div>
          </div>
          <span class="badge badge-${r.status === 'completed' ? 'success' : 'warning'}">${r.status.toUpperCase()}</span>
        </div>
      `).join('');
    }
  }

  bindEvents() {
    document.getElementById('btn-quick-predict')?.addEventListener('click', () => {
      this.appState.navigateToTab('predictor');
    });

    document.getElementById('btn-card-health-score')?.addEventListener('click', () => {
      document.getElementById('btn-open-profile')?.click();
    });

    document.getElementById('btn-card-reports')?.addEventListener('click', () => {
      this.appState.navigateToTab('analyzer');
    });

    document.getElementById('btn-card-reminders')?.addEventListener('click', () => {
      this.appState.navigateToTab('medicines');
    });
  }
}
