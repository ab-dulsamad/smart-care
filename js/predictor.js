/**
 * SmartCare AI - Phase 3 Diagnostic Engine (Step 3 Results Generator)
 */

import { MEDICAL_DATA } from './data.js';
import { Storage } from './storage.js';

export class DiseasePredictor {
  constructor(appState, questionnaire) {
    this.appState = appState;
    this.questionnaire = questionnaire;

    this.init();
  }

  init() {
    document.getElementById('btn-run-prediction-step3')?.addEventListener('click', () => {
      this.calculateAndRenderPrediction();
    });
  }

  calculateAndRenderPrediction() {
    const selectedSymIds = Array.from(this.questionnaire.selectedSymptoms);
    const baseline = this.questionnaire.getBaselineData();
    const followUp = this.questionnaire.followUpAnswers;



    // Match candidate diseases
    const rankedResults = MEDICAL_DATA.diseases.map(disease => {
      const matchedSymptoms = disease.symptoms.filter(symId => selectedSymIds.includes(symId));

      if (matchedSymptoms.length === 0) return { disease, score: 0, matchedSymptoms: [] };

      let baseScore = (matchedSymptoms.length / disease.symptoms.length) * 70;

      // Risk factor multipliers
      if (baseline.smoking === 'Yes' && disease.riskFactors.includes('smoking')) baseScore += 10;
      if (baseline.hypertension === 'Yes' && disease.riskFactors.includes('hypertension')) baseScore += 10;
      if (baseline.diabetes === 'Yes' && disease.riskFactors.includes('diabetes')) baseScore += 10;

      // Follow-up answer specific weight bonuses
      if (followUp['chest_radiation'] === 'Left arm or shoulder' && disease.id === 'cad') baseScore += 15;
      if (followUp['headache_associated'] === 'Sensitivity to light or sound' && disease.id === 'migraine') baseScore += 15;
      if (followUp['abdo_location'] === 'Lower right quadrant (appendix area)') baseScore += 15;

      const finalScore = Math.min(Math.round(baseScore), 98);

      return { disease, score: finalScore, matchedSymptoms };
    }).filter(r => r.score >= 25).sort((a, b) => b.score - a.score);

    // Save prediction in LocalStorage and AppState
    if (rankedResults.length > 0) {
      const topMatch = rankedResults[0];
      const logEntry = {
        date: new Date().toLocaleDateString(),
        condition: topMatch.disease.name,
        confidence: topMatch.score,
        specialist: topMatch.disease.specialist,
        urgency: topMatch.disease.urgency
      };
      Storage.savePrediction(logEntry);
      this.appState.lastPrediction = topMatch;
    }

    // Advance Wizard to Step 3
    this.questionnaire.goToStep(3);
    this.renderStep3Output(rankedResults, baseline);
  }

  renderStep3Output(results, baseline) {
    const container = document.getElementById('step3-prediction-output');
    if (!container) return;

    if (results.length === 0) {
      container.innerHTML = `
        <div style="text-align:center; padding:2rem; color:var(--text-muted);">
          <i class="fa-solid fa-clipboard-question" style="font-size:3rem; color:var(--accent-amber); margin-bottom:1rem;"></i>
          <h3>No High Probability Condition Match</h3>
          <p>The selected symptom combination does not strongly align with known disease profiles in our baseline database. Please consult a licensed physician for clinical physical examination.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1.5rem;">
        <div>
          <h3 style="font-size:1.3rem;"><i class="fa-solid fa-square-poll-vertical" style="color:var(--accent-cyan);"></i> Diagnostic Risk Evaluation</h3>
          <p style="font-size:0.85rem; color:var(--text-muted);">Evaluated ${results.length} candidate condition(s) based on your baseline & dynamic follow-up answers.</p>
        </div>
        <button id="btn-print-summary" class="btn-preset" style="font-size:0.85rem; padding:0.4rem 0.8rem;">
          <i class="fa-solid fa-file-pdf"></i> Download PDF Report
        </button>
      </div>
    ` + results.map(item => {
      const d = item.disease;
      return `
        <div class="glass-card" style="margin-bottom:1.5rem; border-left: 4px solid ${d.urgency === 'Critical' ? 'var(--accent-rose)' : 'var(--primary-light)'}">
          
          <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:1rem;">
            <div>
              <h3 style="font-size:1.25rem; color:var(--text-main);">${d.name}</h3>
              <span style="font-size:0.85rem; color:var(--text-muted);"><i class="fa-solid fa-user-doctor"></i> Recommended Specialist: <strong>${d.specialist}</strong></span>
            </div>
            <span class="badge badge-${d.urgencyBadge}">${d.urgency} Urgency Risk</span>
          </div>

          <!-- Confidence Score Bar -->
          <div style="margin-bottom:1rem;">
            <div style="display:flex; justify-content:space-between; font-size:0.85rem; font-weight:600; margin-bottom:0.3rem;">
              <span>AI Match Confidence</span>
              <span style="color:var(--accent-cyan); font-weight:700;">${item.score}% Confidence</span>
            </div>
            <div class="confidence-bar-wrapper">
              <div class="confidence-bar-fill" style="width: ${item.score}%;"></div>
            </div>
          </div>

          <!-- Diagnostic Reasoning -->
          <div style="background:rgba(0,0,0,0.2); padding:0.85rem; border-radius:var(--radius-sm); margin-bottom:1rem; font-size:0.88rem;">
            <strong style="color:var(--primary-light);"><i class="fa-solid fa-brain"></i> AI Reasoning:</strong> ${d.reasoning}
          </div>

          <div class="grid-2" style="gap:1rem; margin-bottom:1rem;">
            <!-- Suggested Tests -->
            <div style="background:rgba(255,255,255,0.02); border:1px solid var(--border-glass); padding:0.85rem; border-radius:var(--radius-sm);">
              <h4 style="font-size:0.85rem; color:var(--accent-cyan); margin-bottom:0.4rem;"><i class="fa-solid fa-vial-virus"></i> Suggested Diagnostic Tests</h4>
              <ul style="padding-left:1.2rem; font-size:0.82rem; color:var(--text-muted);">
                ${d.suggestedTests.map(t => `<li>${t}</li>`).join('')}
              </ul>
            </div>

            <!-- Home Care Tips -->
            <div style="background:rgba(255,255,255,0.02); border:1px solid var(--border-glass); padding:0.85rem; border-radius:var(--radius-sm);">
              <h4 style="font-size:0.85rem; color:var(--accent-emerald); margin-bottom:0.4rem;"><i class="fa-solid fa-house-medical"></i> Home Care & Support Tips</h4>
              <ul style="padding-left:1.2rem; font-size:0.82rem; color:var(--text-muted);">
                ${d.homeCareTips.map(h => `<li>${h}</li>`).join('')}
              </ul>
            </div>
          </div>

          <!-- Urgent Warning Alert -->
          ${d.urgentWarning ? `
            <div style="background:rgba(239,68,68,0.12); border:1px solid rgba(239,68,68,0.3); padding:0.75rem; border-radius:var(--radius-sm); font-size:0.85rem; color:var(--text-main);">
              <strong style="color:var(--accent-rose);"><i class="fa-solid fa-triangle-exclamation"></i> Urgent Notice:</strong> ${d.urgentWarning}
            </div>
          ` : ''}

        </div>
      `;
    }).join('');

    document.getElementById('btn-print-summary')?.addEventListener('click', () => {
      window.print();
    });
  }
}
