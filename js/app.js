/**
 * SmartCare AI - Master Application Coordinator
 */

import { AuthModule } from './auth.js';
import { DashboardModule } from './dashboard.js';
import { QuestionnaireManager } from './questionnaire.js';
import { DiseasePredictor } from './predictor.js';
import { MedicalReportAnalyzer } from './analyzer.js';
import { MedicineManager } from './medicines.js';
import { AboutModule } from './about.js';
import { VitalsTracker } from './vitals.js';
import { AnalyticsModule } from './analytics.js';

class SmartCareApp {
  constructor() {
    this.lastPrediction = null;
    this.lastReport = null;
    this.currentTheme = localStorage.getItem('smartcare-theme') || 'light';

    this.init();
  }

  init() {
    this.applyTheme(this.currentTheme);
    this.bindNavigation();
    this.bindThemeToggle();

    // Instantiate Modules
    this.auth = new AuthModule(this);
    this.dashboard = new DashboardModule(this);
    this.questionnaire = new QuestionnaireManager(this);
    this.predictor = new DiseasePredictor(this, this.questionnaire);
    this.analyzer = new MedicalReportAnalyzer(this);
    this.medicines = new MedicineManager(this);
    this.about = new AboutModule(this);
    this.vitals = new VitalsTracker(this);
    this.analytics = new AnalyticsModule(this);

    // Initial Tab from URL param or hash
    const urlTab = new URLSearchParams(window.location.search).get('tab') || window.location.hash.replace('#', '');
    if (urlTab) this.navigateToTab(urlTab);
  }

  bindNavigation() {
    document.querySelectorAll('.nav-btn, .sidebar-link').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const tabTarget = e.currentTarget.dataset.tab;
        if (tabTarget) this.navigateToTab(tabTarget);
      });
    });
  }

  navigateToTab(tabId) {
    document.querySelectorAll('.nav-btn').forEach(btn => {
      if (btn.dataset.tab === tabId) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    document.querySelectorAll('.tab-content').forEach(content => {
      if (content.id === `tab-${tabId}`) {
        content.classList.add('active');
      } else {
        content.classList.remove('active');
      }
    });
  }

  bindThemeToggle() {
    document.getElementById('theme-toggle-btn')?.addEventListener('click', () => {
      this.currentTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
      this.applyTheme(this.currentTheme);
    });
  }

  applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('smartcare-theme', theme);

    const icon = document.querySelector('#theme-toggle-btn i');
    if (icon) {
      icon.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    }
  }

  showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `<i class="fa-solid fa-bell"></i> <span>${message}</span>`;

    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      document.body.appendChild(container);
    }

    container.appendChild(toast);

    setTimeout(() => {
      toast.remove();
    }, 3500);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.app = new SmartCareApp();
});
