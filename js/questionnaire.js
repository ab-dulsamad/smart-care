/**
 * SmartCare AI - Dynamic Adaptive Symptom Questionnaire Manager (Phase 3)
 */

import { Storage } from './storage.js';
import { MEDICAL_DATA } from './data.js';

export class QuestionnaireManager {
  constructor(appState) {
    this.appState = appState;
    this.currentStep = 1;
    this.selectedSymptoms = new Set();
    this.followUpAnswers = {};

    this.init();
  }

  init() {
    this.renderCategoryPills();
    this.renderSymptomGrid();
    this.bindEvents();
  }

  renderCategoryPills() {
    const container = document.getElementById('category-pills-container');
    if (!container) return;

    let html = `<button class="cat-pill active" data-cat="all"><i class="fa-solid fa-layer-group"></i> All</button>`;
    MEDICAL_DATA.categories.forEach(cat => {
      html += `
        <button class="cat-pill" data-cat="${cat.id}">
          <i class="fa-solid ${cat.icon}"></i> ${cat.name}
        </button>
      `;
    });
    container.innerHTML = html;
  }

  renderSymptomGrid(searchTerm = '') {
    const grid = document.getElementById('symptom-grid');
    if (!grid) return;

    const term = searchTerm.toLowerCase().trim();
    const activeCat = this.activeCat || 'all';

    const filtered = MEDICAL_DATA.symptoms.filter(sym => {
      const matchCat = activeCat === 'all' || sym.category === activeCat;
      const matchSearch = !term || sym.name.toLowerCase().includes(term);
      return matchCat && matchSearch;
    });

    grid.innerHTML = filtered.map(sym => {
      const isSelected = this.selectedSymptoms.has(sym.id);
      return `
        <div class="symptom-chip ${isSelected ? 'selected' : ''}" data-id="${sym.id}">
          <span>${sym.name}</span>
          <i class="fa-solid ${isSelected ? 'fa-check-circle' : 'fa-plus'}"></i>
        </div>
      `;
    }).join('');
  }

  bindEvents() {
    // Category pill filtering
    document.getElementById('category-pills-container')?.addEventListener('click', (e) => {
      const btn = e.target.closest('.cat-pill');
      if (!btn) return;

      document.querySelectorAll('.cat-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      this.activeCat = btn.dataset.cat;
      this.renderSymptomGrid();
    });

    // Search input
    document.getElementById('symptom-search-input')?.addEventListener('input', (e) => {
      this.renderSymptomGrid(e.target.value);
    });

    // Toggle symptom selection
    document.getElementById('symptom-grid')?.addEventListener('click', (e) => {
      const chip = e.target.closest('.symptom-chip');
      if (!chip) return;

      const symId = chip.dataset.id;
      if (this.selectedSymptoms.has(symId)) {
        this.selectedSymptoms.delete(symId);
      } else {
        this.selectedSymptoms.add(symId);
      }

      this.renderSymptomGrid();
      this.renderSelectedTags();
    });

    // Stepper Wizard Buttons
    document.getElementById('btn-to-step2')?.addEventListener('click', () => {
      if (this.selectedSymptoms.size === 0) {
        this.appState.showToast('Please select at least one primary symptom to continue.', 'warning');
        return;
      }
      this.goToStep(2);
    });

    document.getElementById('btn-back-to-step1')?.addEventListener('click', () => {
      this.goToStep(1);
    });
  }

  renderSelectedTags() {
    const container = document.getElementById('selected-tags-wrapper');
    if (!container) return;

    if (this.selectedSymptoms.size === 0) {
      container.innerHTML = `<span class="text-muted" style="font-size:0.85rem;">No symptoms selected. Choose from catalog above.</span>`;
      return;
    }

    container.innerHTML = Array.from(this.selectedSymptoms).map(id => {
      const s = MEDICAL_DATA.symptoms.find(item => item.id === id);
      return `
        <div class="selected-tag">
          <span>${s ? s.name : id}</span>
          <button data-remove="${id}"><i class="fa-solid fa-xmark"></i></button>
        </div>
      `;
    }).join('');

    container.querySelectorAll('button[data-remove]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        this.selectedSymptoms.delete(e.currentTarget.dataset.remove);
        this.renderSymptomGrid();
        this.renderSelectedTags();
      });
    });
  }

  goToStep(stepNumber) {
    this.currentStep = stepNumber;

    // Update Stepper UI Header
    document.querySelectorAll('.wizard-step').forEach(step => {
      if (parseInt(step.dataset.step) === stepNumber) {
        step.classList.add('active');
      } else {
        step.classList.remove('active');
      }
    });

    // Update Wizard Views
    document.querySelectorAll('.wizard-view').forEach(view => {
      if (view.id === `wizard-step-${stepNumber}`) {
        view.classList.add('active');
      } else {
        view.classList.remove('active');
      }
    });

    if (stepNumber === 2) {
      this.renderFollowUpTree();
    }
  }

  renderFollowUpTree() {
    const container = document.getElementById('followup-questions-container');
    if (!container) return;

    const activeSyms = Array.from(this.selectedSymptoms);
    let questionsToAsk = [];

    activeSyms.forEach(symId => {
      if (MEDICAL_DATA.symptomQuestionTrees[symId]) {
        questionsToAsk.push(...MEDICAL_DATA.symptomQuestionTrees[symId]);
      }
    });

    if (questionsToAsk.length === 0) {
      container.innerHTML = `
        <div style="background:rgba(255,255,255,0.03); padding:1.25rem; border-radius:var(--radius-md); text-align:center; color:var(--text-muted);">
          <i class="fa-solid fa-check-circle" style="font-size:2rem; color:var(--accent-emerald); margin-bottom:0.5rem;"></i>
          <p>No specific targeted follow-up questions needed for these symptoms. Ready to calculate predictions.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = questionsToAsk.map((q, idx) => `
      <div class="question-card" style="background:rgba(0,0,0,0.2); border:1px solid var(--border-glass); padding:1.25rem; border-radius:var(--radius-md); margin-bottom:1rem;">
        <h4 style="font-size:0.95rem; margin-bottom:0.75rem; color:var(--text-main);">
          <i class="fa-solid fa-circle-question" style="color:var(--accent-cyan);"></i> Q${idx + 1}: ${q.question}
        </h4>
        <div class="options-grid" style="display:flex; flex-wrap:wrap; gap:0.5rem;">
          ${q.options.map(opt => `
            <button class="option-btn" data-qid="${q.id}" data-val="${opt}">
              ${opt}
            </button>
          `).join('')}
        </div>
      </div>
    `).join('');

    // Attach question answer listener
    container.querySelectorAll('.option-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const qid = e.currentTarget.dataset.qid;
        const val = e.currentTarget.dataset.val;

        // Deselect sibling buttons in same question card
        e.currentTarget.parentElement.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
        e.currentTarget.classList.add('selected');

        this.followUpAnswers[qid] = val;
      });
    });
  }

  getBaselineData() {
    const user = Storage.getUser() || {};
    return {
      age: document.getElementById('step1-age')?.value || user.age || 38,
      gender: document.getElementById('step1-gender')?.value || user.gender || 'Male',
      height: document.getElementById('step1-height')?.value || user.heightCm || 178,
      weight: document.getElementById('step1-weight')?.value || user.weightKg || 76,
      duration: document.getElementById('step1-duration')?.value || '1-3 days',
      severity: document.getElementById('step1-severity')?.value || '5',
      fever: document.getElementById('step1-fever')?.value || 'No',
      pain: document.getElementById('step1-pain')?.value || 'No',
      medicines: document.getElementById('step1-medicines')?.value || 'None',
      smoking: document.getElementById('step1-smoking')?.value || 'No',
      alcohol: document.getElementById('step1-alcohol')?.value || 'No',
      diabetes: document.getElementById('step1-diabetes')?.value || 'No',
      hypertension: document.getElementById('step1-hypertension')?.value || 'No',
      surgeries: document.getElementById('step1-surgeries')?.value || 'None',
      familyHistory: document.getElementById('step1-family')?.value || 'None',
      travel: document.getElementById('step1-travel')?.value || 'No',
      food: document.getElementById('step1-food')?.value || 'No'
    };
  }
}
