/**
 * SmartCare AI - Platform Information & About Module
 */

export class AboutModule {
  constructor(appState) {
    this.appState = appState;
    this.init();
  }

  init() {
    this.bindEvents();
  }

  bindEvents() {
    // FAQ Accordion Toggle
    document.querySelectorAll('.faq-question')?.forEach(questionHeader => {
      questionHeader.addEventListener('click', (e) => {
        const parent = e.currentTarget.parentElement;
        parent?.classList.toggle('active');
      });
    });
  }
}
