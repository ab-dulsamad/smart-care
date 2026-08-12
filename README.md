# 🩺 SmartCare AI - Clinical Intelligence Suite

[![License: MIT](https://img.shields.io/badge/License-MIT-teal.svg)](LICENSE)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Privacy-First](https://img.shields.io/badge/Privacy-100%25_Client--Side_Local-brightgreen.svg)](#privacy--security-architecture)

> **SmartCare AI** is a privacy-first, next-generation web application designed to bridge the gap between patient symptoms and clinical clarity. It provides adaptive multi-step disease risk screening, AI-powered medical report biomarker parsing, drug lookup & interaction guides, and daily dosage reminders—all running 100% locally inside the browser.

---

## 📸 Interface Previews

### 1. Interactive Health Dashboard
*Central hub displaying overall health scores, vital status, recent diagnostic logs, and upcoming medication reminders.*
![SmartCare AI Dashboard](assets/images/dashboard_preview.png)

---

### 2. Adaptive Disease Risk Predictor (3-Step Wizard)
*Multi-stage symptom intake with dynamic clarification trees and risk-weighted disease confidence scoring.*
![Adaptive Disease Predictor](assets/images/disease_predictor.png)

---

### 3. AI Medical Report Summarizer & OCR
*Automated extraction of lab report biomarkers (Hemoglobin, Glucose, Cholesterol, WBC, etc.) with out-of-range flag indicators and plain-English executive summaries.*
![Medical Report Analyzer](assets/images/report_analyzer.png)

---

### 4. Medicine Guide & Dosage Reminders
*Medication encyclopedia with dosage instructions, drug interactions, side effects, and scheduled reminder tracking.*
![Medicine Guide & Reminders](assets/images/medicine_reminders.png)

---

## ✨ Key Features

- 🧠 **Adaptive Multi-Step Disease Screening**: 3-step wizard evaluating baseline patient profiles, lifestyle risk factors (smoking, hypertension, diabetes), and symptom follow-up question trees.
- 📋 **AI Medical Report & Biomarker Extractor**: Parses raw lab text and PDFs to identify critical biomarkers (e.g. Hemoglobin, Glucose, WBC, HbA1c, Creatinine) and highlight out-of-range clinical flags.
- 🚨 **Real-Time Red-Flag Emergency Triage**: Continuous safety monitoring engine that detects life-threatening indicators (such as severe chest pain radiating to the jaw/arm or thunderclap headaches) and triggers instant 911/112 emergency modals.
- 💊 **Medication Encyclopedia & Dosage Scheduling**: Searchable database of common medications, side-effects, interactions, and custom scheduled alerts stored locally.
- 🌙 **Modern Glassmorphism UI & Dark/Light Mode**: Styled with vanilla CSS, glass design system tokens, smooth animations, and custom theme switching.
- 🔒 **Privacy-First Architecture**: 100% local client-side execution—no personal health information (PHI) is ever transmitted to remote servers.

---

## 🏗 System Architecture

SmartCare AI is built using a modular, decoupled JavaScript architecture organized around a central state manager and specialized feature controllers.

```mermaid
flowchart TD
    subgraph UI ["User Interface (HTML5 / Vanilla CSS)"]
        Header["Sticky App Header & Navigation"]
        DashView["Dashboard Section"]
        PredictorView["Adaptive Predictor Wizard"]
        ReportView["Report Summarizer & OCR"]
        MedsView["Medicine Guide & Reminders"]
    end

    subgraph Core ["Application Core (JavaScript ES Modules)"]
        App["SmartCareApp Manager (app.js)"]
        DataDB[("Medical Knowledge Base (data.js)")]
        StorageLayer["LocalStorage Persistence Engine (storage.js)"]
    end

    subgraph Engines ["Clinical Analysis Engines"]
        PredictEngine["Disease Risk Predictor Engine (predictor.js)"]
        ReportEngine["Lab Biomarker Parser & OCR (analyzer.js)"]
        MedEngine["Medication Lookup & Reminders (medicines.js)"]
        VitalsEngine["Vitals Tracker & Chart Analytics (vitals.js / Chart.js)"]
        EmergencyTriage["Red-Flag Emergency Detector"]
    end

    Header -->|Tab Switches| App
    App -->|Coordinates| PredictEngine
    App -->|Coordinates| ReportEngine
    App -->|Coordinates| MedEngine
    App -->|Coordinates| VitalsEngine

    PredictEngine -->|Queries Rules| DataDB
    ReportEngine -->|Biomarker Regex Patterns| DataDB
    PredictEngine -->|Checks Critical Flags| EmergencyTriage

    PredictEngine -->|Persists Predictions| StorageLayer
    ReportEngine -->|Persists Extracted Reports| StorageLayer
    MedEngine -->|Persists Reminders| StorageLayer

    StorageLayer -->|Populates Overview| DashView
    PredictEngine -->|Renders Step 3 Diagnostic Report| PredictorView
    ReportEngine -->|Renders Biomarker Badges & Summary| ReportView
    MedEngine -->|Renders Active Dosage Cards| MedsView
```

### Component Breakdown

| Module | File | Responsibility |
| :--- | :--- | :--- |
| **App Master** | `js/app.js` | Initializes all feature modules, controls tab navigation, manages dark/light theme state, and triggers toast notifications. |
| **Knowledge Base** | `js/data.js` | Contains static medical datasets, symptom taxonomy, dynamic follow-up question trees, disease risk weighting models, and medication dictionaries. |
| **Diagnostic Predictor** | `js/predictor.js` | Calculates disease confidence percentages using symptom overlap, baseline patient risk factors, and follow-up question weight multipliers. |
| **Report Summarizer** | `js/analyzer.js` | Uses regex-based pattern matching and biomarker reference ranges to extract lab values, flag abnormal indicators, and generate plain-English summaries. |
| **Medicine Manager** | `js/medicines.js` | Handles medication search indexing, drug interaction warnings, and daily dosage reminder management. |
| **Wizard Controller** | `js/questionnaire.js` | Manages state and step transitions (Step 1 -> Step 2 -> Step 3) for the symptom screening intake wizard. |
| **Storage Engine** | `js/storage.js` | Wrapper around `window.localStorage` for patient profile attributes, report logs, scheduled reminders, and prediction histories. |
| **Vitals & Analytics** | `js/vitals.js`, `js/analytics.js` | Integrates with Chart.js to render health score trends and vital sign metrics. |
| **Single Browser Bundle** | `js/bundle.js` | Consolidated browser script that allows running the full application directly via `file://` protocol without any build tools. |

---

## 🚀 How to Run

SmartCare AI requires **no build tools, transpilers, or backend services** to run. You can choose any of the execution methods below:

### Method 1: Direct File Execution (Zero Setup)
1. Download or clone this repository.
2. Double-click `index.html` or open it directly in any modern browser (Google Chrome, Microsoft Edge, Mozilla Firefox, or Apple Safari).

---

### Method 2: Python Local Server
If you prefer running via HTTP:
```bash
# Navigate to project directory
cd "smart health"

# Start Python 3 HTTP server on port 8000
python -m http.server 8000
```
Then open your browser and navigate to `http://localhost:8000`.

---

### Method 3: Node.js (`npx`)
Using lightweight Node.js development servers:
```bash
# Option A: using http-server
npx http-server -p 8000

# Option B: using live-server (auto-reloads on file changes)
npx live-server
```

---

### Method 4: Visual Studio Code (Live Server Extension)
1. Open the project folder in VS Code.
2. Install the **Live Server** extension (by Ritwick Dey).
3. Click **"Go Live"** in the bottom status bar or right-click `index.html` and select **Open with Live Server**.

---

## 📁 Repository Directory Structure

```
smart health/
├── index.html                  # Main application HTML markup & multi-tab layout
├── Sample Medical Report.pdf   # Clinical sample lab report for testing
├── Synthetic Lung Cancer Medical Test Report.pdf # Additional sample PDF
├── assets/
│   └── images/
│       ├── dashboard_preview.png   # Dashboard UI preview screenshot
│       ├── disease_predictor.png   # Predictor wizard UI preview screenshot
│       ├── report_analyzer.png     # Report summarizer UI preview screenshot
│       └── medicine_reminders.png  # Medicine guide UI preview screenshot
├── css/
│   └── style.css               # Design system tokens, glassmorphism, responsive grid & themes
└── js/
    ├── app.js                  # Master application orchestrator
    ├── data.js                 # Medical knowledge base & symptom/disease dataset
    ├── predictor.js            # Multi-step disease risk calculation engine
    ├── analyzer.js             # Biomarker parsing & report summary engine
    ├── medicines.js            # Medication search & dosage reminder controller
    ├── questionnaire.js        # Predictor wizard UI stepper manager
    ├── storage.js              # LocalStorage client-side persistence
    ├── vitals.js               # Chart.js integration for vital signs
    ├── analytics.js            # Health score calculations
    ├── auth.js                 # User profile modal controller
    ├── about.js                # FAQ & platform info accordion controller
    └── bundle.js               # Standalone zero-dependency browser bundle
```

---

## ⚠️ Medical Disclaimer

> **IMPORTANT:** SmartCare AI is created strictly for educational, informational, and clinical decision-support reference. It does **not** provide definitive clinical diagnoses, medical advice, or treatment prescriptions. Always consult a licensed healthcare professional or physician for official clinical evaluations. In the event of a medical emergency, immediately call **911 (US)** / **112 (EU/UK)** or go to your nearest emergency room.

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.
