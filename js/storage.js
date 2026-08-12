/**
 * SmartCare AI - Storage & Session Management
 */

class StorageManager {
  constructor() {
    this.KEY_USER = 'smartcare_user';
    this.KEY_PREDICTIONS = 'smartcare_predictions';
    this.KEY_REPORTS = 'smartcare_reports';
    this.KEY_REMINDERS = 'smartcare_reminders';
    this.KEY_CHAT = 'smartcare_chat';
    this.KEY_VITALS = 'smartcare_vitals';

    this.initDefaultUser();
  }

  initDefaultUser() {
    if (!localStorage.getItem(this.KEY_USER)) {
      const defaultUser = {
        name: 'Alex Johnson',
        email: 'alex.johnson@example.com',
        age: 38,
        gender: 'Male',
        heightCm: 178,
        weightKg: 76,
        bloodGroup: 'O+',
        chronicDiseases: ['Mild Hypertension'],
        allergies: ['Penicillin', 'Peanuts'],
        medicalHistory: ['Appendectomy in 2018'],
        healthScore: 84
      };
      localStorage.setItem(this.KEY_USER, JSON.stringify(defaultUser));
    }

    if (!localStorage.getItem(this.KEY_REMINDERS)) {
      const defaultReminders = [
        { id: 1, name: 'Lisinopril 10mg', time: '08:00 AM', status: 'completed', frequency: 'Daily Morning' },
        { id: 2, name: 'Multivitamin', time: '01:00 PM', status: 'pending', frequency: 'Daily Lunch' },
        { id: 3, name: 'Metformin 500mg', time: '07:30 PM', status: 'pending', frequency: 'Daily Evening' }
      ];
      localStorage.setItem(this.KEY_REMINDERS, JSON.stringify(defaultReminders));
    }
  }

  getUser() {
    return JSON.parse(localStorage.getItem(this.KEY_USER));
  }

  saveUser(userData) {
    localStorage.setItem(this.KEY_USER, JSON.stringify(userData));
  }

  getPredictions() {
    return JSON.parse(localStorage.getItem(this.KEY_PREDICTIONS) || '[]');
  }

  savePrediction(item) {
    const list = this.getPredictions();
    list.unshift(item);
    localStorage.setItem(this.KEY_PREDICTIONS, JSON.stringify(list.slice(0, 20)));
  }

  getReports() {
    return JSON.parse(localStorage.getItem(this.KEY_REPORTS) || '[]');
  }

  saveReport(report) {
    const list = this.getReports();
    list.unshift(report);
    localStorage.setItem(this.KEY_REPORTS, JSON.stringify(list.slice(0, 20)));
  }

  getReminders() {
    return JSON.parse(localStorage.getItem(this.KEY_REMINDERS) || '[]');
  }

  saveReminders(reminders) {
    localStorage.setItem(this.KEY_REMINDERS, JSON.stringify(reminders));
  }

  addReminder(reminder) {
    const list = this.getReminders();
    list.push(reminder);
    this.saveReminders(list);
  }
}

export const Storage = new StorageManager();
