/**
 * SmartCare AI - User Authentication & Profile Module (Phase 1)
 */

import { Storage } from './storage.js';

export class AuthModule {
  constructor(appState) {
    this.appState = appState;
    this.currentUser = Storage.getUser();

    this.init();
  }

  init() {
    this.updateUserBadgeUI();
    this.bindEvents();
  }

  updateUserBadgeUI() {
    const user = Storage.getUser();
    const badgeName = document.getElementById('user-badge-name');
    if (badgeName && user) {
      badgeName.innerText = user.name;
    }
  }

  bindEvents() {
    // Open Profile Modal
    document.getElementById('btn-open-profile')?.addEventListener('click', () => {
      this.openProfileModal();
    });

    // Save Profile Form
    document.getElementById('profile-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const updated = {
        ...this.currentUser,
        name: document.getElementById('prof-name').value,
        age: parseInt(document.getElementById('prof-age').value),
        gender: document.getElementById('prof-gender').value,
        heightCm: parseInt(document.getElementById('prof-height').value),
        weightKg: parseInt(document.getElementById('prof-weight').value),
        bloodGroup: document.getElementById('prof-blood').value
      };

      Storage.saveUser(updated);
      this.currentUser = updated;
      this.updateUserBadgeUI();
      this.closeProfileModal();
      this.appState.showToast('Profile updated successfully!', 'success');
    });

    // Login Form Submit
    document.getElementById('login-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      this.appState.showToast('Logged in successfully as ' + this.currentUser.name, 'success');
      document.getElementById('auth-modal')?.classList.remove('active');
    });
  }

  openProfileModal() {
    const modal = document.getElementById('profile-modal');
    if (!modal) return;

    const u = Storage.getUser();
    if (u) {
      document.getElementById('prof-name').value = u.name;
      document.getElementById('prof-email').value = u.email;
      document.getElementById('prof-age').value = u.age;
      document.getElementById('prof-gender').value = u.gender;
      document.getElementById('prof-height').value = u.heightCm;
      document.getElementById('prof-weight').value = u.weightKg;
      document.getElementById('prof-blood').value = u.bloodGroup;
    }

    modal.classList.add('active');
  }

  closeProfileModal() {
    document.getElementById('profile-modal')?.classList.remove('active');
  }
}
