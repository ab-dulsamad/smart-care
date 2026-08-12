/**
 * SmartCare AI - Phase 7 Medicine Guide & Phase 8 Reminders Manager
 */

import { MEDICAL_DATA } from './data.js';
import { Storage } from './storage.js';

export class MedicineManager {
  constructor(appState) {
    this.appState = appState;

    this.init();
  }

  init() {
    this.renderMedicineList();
    this.renderReminders();
    this.bindEvents();
  }

  renderMedicineList(searchTerm = '') {
    const container = document.getElementById('medicine-guide-container');
    if (!container) return;

    const term = searchTerm.toLowerCase().trim();
    const filtered = MEDICAL_DATA.medicines.filter(m => !term || m.name.toLowerCase().includes(term) || m.category.toLowerCase().includes(term));

    if (filtered.length === 0) {
      container.innerHTML = `<div class="empty-state" style="grid-column:1/-1;"><p>No matching medicines found in database.</p></div>`;
      return;
    }

    container.innerHTML = filtered.map(m => `
      <div class="glass-card" style="margin-bottom:1rem;">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:0.75rem;">
          <div>
            <h3 style="font-size:1.15rem; color:var(--text-main);">${m.name}</h3>
            <span class="badge badge-info">${m.category}</span>
          </div>
          <button class="btn-preset btn-add-med-reminder" data-medname="${m.name}" style="font-size:0.8rem; padding:0.35rem 0.75rem;">
            <i class="fa-solid fa-bell"></i> Set Reminder
          </button>
        </div>

        <p style="font-size:0.9rem; color:var(--text-muted); margin-bottom:0.75rem;"><strong>Uses:</strong> ${m.uses}</p>

        <div class="grid-2" style="gap:0.75rem; font-size:0.85rem;">
          <div style="background:rgba(0,0,0,0.2); padding:0.6rem; border-radius:6px;">
            <strong style="color:var(--primary-light);"><i class="fa-solid fa-capsules"></i> Standard Dosage:</strong> ${m.dosage}
          </div>
          <div style="background:rgba(0,0,0,0.2); padding:0.6rem; border-radius:6px;">
            <strong style="color:var(--accent-amber);"><i class="fa-solid fa-triangle-exclamation"></i> Common Side Effects:</strong> ${m.sideEffects}
          </div>
        </div>

        <div style="margin-top:0.75rem; font-size:0.83rem; color:var(--text-muted);">
          <strong>Drug Interactions:</strong> ${m.interactions} • <strong>Missed Dose:</strong> ${m.missedDose}
        </div>
      </div>
    `).join('');

    // Attach Set Reminder buttons
    container.querySelectorAll('.btn-add-med-reminder').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const medName = e.currentTarget.dataset.medname;
        this.openAddReminderModal(medName);
      });
    });
  }

  renderReminders() {
    const container = document.getElementById('medicine-reminders-container');
    if (!container) return;

    const list = Storage.getReminders();

    if (list.length === 0) {
      container.innerHTML = `<span class="text-muted" style="font-size:0.85rem;">No active medicine reminders scheduled.</span>`;
      return;
    }

    container.innerHTML = list.map(r => `
      <div class="glass-card" style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.75rem; padding:1rem;">
        <div style="display:flex; align-items:center; gap:0.75rem;">
          <div style="width:38px; height:38px; border-radius:50%; background:rgba(13,148,136,0.2); color:var(--primary-light); display:flex; align-items:center; justify-content:center;">
            <i class="fa-solid fa-pills"></i>
          </div>
          <div>
            <h4 style="font-size:0.95rem; margin-bottom:0.1rem;">${r.name}</h4>
            <span style="font-size:0.8rem; color:var(--text-muted);"><i class="fa-regular fa-clock"></i> ${r.time} (${r.frequency})</span>
          </div>
        </div>
        <div style="display:flex; align-items:center; gap:0.5rem;">
          <button class="btn-preset btn-toggle-reminder-status" data-id="${r.id}" style="font-size:0.8rem; padding:0.35rem 0.75rem;">
            <i class="fa-solid ${r.status === 'completed' ? 'fa-circle-check' : 'fa-circle'}"></i> ${r.status === 'completed' ? 'Completed' : 'Mark Taken'}
          </button>
        </div>
      </div>
    `).join('');

    // Attach Status toggle listener
    container.querySelectorAll('.btn-toggle-reminder-status').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = parseInt(e.currentTarget.dataset.id);
        const reminders = Storage.getReminders();
        const found = reminders.find(r => r.id === id);
        if (found) {
          found.status = found.status === 'completed' ? 'pending' : 'completed';
          Storage.saveReminders(reminders);
          this.renderReminders();
          this.appState.showToast(`Updated ${found.name} status to ${found.status}!`, 'info');
        }
      });
    });
  }

  bindEvents() {
    // Medicine Search Filter
    document.getElementById('medicine-search-input')?.addEventListener('input', (e) => {
      this.renderMedicineList(e.target.value);
    });

    // Add New Reminder Form Submit
    document.getElementById('add-reminder-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const medName = document.getElementById('rem-med-name').value;
      const time = document.getElementById('rem-med-time').value;
      const freq = document.getElementById('rem-med-freq').value;

      const newRem = {
        id: Date.now(),
        name: medName,
        time: time,
        frequency: freq,
        status: 'pending'
      };

      Storage.addReminder(newRem);
      this.renderReminders();
      this.closeAddReminderModal();
      this.appState.showToast(`Reminder added for ${medName}`, 'success');
    });

    // Open Add Reminder Modal Button
    document.getElementById('btn-open-add-reminder')?.addEventListener('click', () => {
      this.openAddReminderModal();
    });
  }

  openAddReminderModal(presetName = '') {
    const modal = document.getElementById('add-reminder-modal');
    if (!modal) return;

    if (presetName) {
      document.getElementById('rem-med-name').value = presetName;
    }
    modal.classList.add('active');
  }

  closeAddReminderModal() {
    document.getElementById('add-reminder-modal')?.classList.remove('active');
  }
}
