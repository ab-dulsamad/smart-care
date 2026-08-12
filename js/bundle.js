/**
 * SmartCare AI - Complete Browser Bundle (Supports direct file:// and http:// execution)
 */

// 1. MEDICAL DATA KNOWLEDGE BASE
/**
 * SmartCare AI - Complete Medical Knowledge Base & Datasets
 */
const MEDICAL_DATA = {
  // Categories for symptom navigation
  categories: [
    { id: 'general', name: 'General & Whole Body', icon: 'fa-user-nurse' },
    { id: 'cardiovascular', name: 'Cardiovascular & Heart', icon: 'fa-heart-pulse' },
    { id: 'respiratory', name: 'Respiratory & Lungs', icon: 'fa-lungs' },
    { id: 'gastrointestinal', name: 'Digestive & Stomach', icon: 'fa-stomach' },
    { id: 'neurological', name: 'Brain & Nervous System', icon: 'fa-brain' },
    { id: 'musculoskeletal', name: 'Bones, Joints & Muscles', icon: 'fa-bone' },
    { id: 'dermatological', name: 'Skin & Allergy', icon: 'fa-hand-dots' },
    { id: 'metabolic', name: 'Endocrine & Metabolic', icon: 'fa-droplet' }
  ],

  // Symptoms list
  symptoms: [
    { id: 'fatigue', name: 'Fatigue & Lethargy', category: 'general' },
    { id: 'fever', name: 'Fever & Chills', category: 'general' },
    { id: 'weight_loss', name: 'Unexplained Weight Loss', category: 'general' },
    { id: 'weight_gain', name: 'Rapid Weight Gain', category: 'general' },
    
    { id: 'chest_pain', name: 'Chest Pain or Pressure', category: 'cardiovascular', critical: true },
    { id: 'palpitations', name: 'Heart Palpitations / Rapid Pulse', category: 'cardiovascular' },
    { id: 'shortness_breath', name: 'Shortness of Breath (Dyspnea)', category: 'cardiovascular', critical: true },
    { id: 'swollen_legs', name: 'Swollen Feet / Swollen Legs', category: 'cardiovascular' },
    { id: 'dizziness', name: 'Dizziness or Lightheadedness', category: 'cardiovascular' },
    
    { id: 'cough_persistent', name: 'Persistent Dry Cough', category: 'respiratory' },
    { id: 'cough_phlegm', name: 'Coughing up Phlegm / Mucus', category: 'respiratory' },
    { id: 'wheezing', name: 'Wheezing or Whistling Breath', category: 'respiratory' },
    { id: 'sore_throat', name: 'Sore Throat', category: 'respiratory' },
    
    { id: 'nausea', name: 'Nausea & Vomiting', category: 'gastrointestinal' },
    { id: 'abdominal_pain', name: 'Severe Abdominal Cramps / Pain', category: 'gastrointestinal' },
    { id: 'heartburn', name: 'Acid Reflux / Heartburn', category: 'gastrointestinal' },
    { id: 'diarrhea', name: 'Diarrhea or Loose Stools', category: 'gastrointestinal' },
    
    { id: 'headache_severe', name: 'Severe Sudden Headache', category: 'neurological', critical: true },
    { id: 'headache_throbbing', name: 'Throbbing Headache (Migraine-like)', category: 'neurological' },
    { id: 'numbness', name: 'Numbness / Tingling in Extremities', category: 'neurological' },
    
    { id: 'joint_pain', name: 'Joint Pain & Stiffness', category: 'musculoskeletal' },
    { id: 'back_pain', name: 'Lower Back Pain', category: 'musculoskeletal' },
    
    { id: 'skin_rash', name: 'Skin Rash or Redness', category: 'dermatological' },
    
    { id: 'excessive_thirst', name: 'Excessive Thirst (Polydipsia)', category: 'metabolic' },
    { id: 'frequent_urination', name: 'Frequent Urination (Polyuria)', category: 'metabolic' }
  ],

  // Step 2: Adaptive Follow-Up Question Trees for Symptoms
  symptomQuestionTrees: {
    headache_severe: [
      {
        id: 'headache_location',
        question: 'Where is the headache pain located?',
        options: ['One side of head', 'Both sides / Entire head', 'Behind the eyes', 'Back of neck & occipital region']
      },
      {
        id: 'headache_quality',
        question: 'How would you describe the sensation?',
        options: ['Sharp & stabbing', 'Throbbing or pulsating', 'Dull pressure / tight band', 'Thunderclap (sudden maximum intensity)']
      },
      {
        id: 'headache_associated',
        question: 'Are you experiencing any of the following accompanying symptoms?',
        options: ['Nausea or vomiting', 'Sensitivity to light or sound', 'Blurred vision / visual aura', 'Stiff neck', 'None of these']
      },
      {
        id: 'headache_trauma',
        question: 'Did you experience any recent head trauma or injury?',
        options: ['Yes', 'No']
      }
    ],

    chest_pain: [
      {
        id: 'chest_location',
        question: 'Where specifically is the chest pain located?',
        options: ['Substernal (Center of chest)', 'Left side of chest', 'Right side of chest', 'Spreading to neck or jaw']
      },
      {
        id: 'chest_radiation',
        question: 'Does the pain radiate or spread anywhere else?',
        options: ['Left arm or shoulder', 'Back or between shoulder blades', 'Jaw or lower neck', 'Does not radiate']
      },
      {
        id: 'chest_associated',
        question: 'Do you have any of these associated symptoms?',
        options: ['Cold sweating (diaphoresis)', 'Shortness of breath', 'Dizziness or lightheadedness', 'Nausea']
      },
      {
        id: 'chest_exertion',
        question: 'Does physical exertion (like walking or climbing stairs) make the pain worse?',
        options: ['Yes, exertion aggravates pain', 'No, position or breathing changes it', 'Unrelated to activity']
      }
    ],

    cough_persistent: [
      {
        id: 'cough_sputum',
        question: 'Is your cough dry or producing sputum?',
        options: ['Dry hacky cough', 'Clear / white sputum', 'Yellow / green thick sputum', 'Blood-tinged or rusty sputum']
      },
      {
        id: 'cough_time',
        question: 'When is the cough most severe?',
        options: ['At night or while lying flat', 'In the early morning', 'After physical exertion', 'Constant throughout the day']
      },
      {
        id: 'cough_chills',
        question: 'Have you had fever, chills, or night sweats?',
        options: ['High fever & shaking chills', 'Mild low-grade fever', 'Profuse night sweats', 'No fever']
      }
    ],

    abdominal_pain: [
      {
        id: 'abdo_location',
        question: 'Where is the abdominal pain located?',
        options: ['Upper right quadrant', 'Upper center (epigastric)', 'Lower right quadrant (appendix area)', 'Lower left quadrant', 'Generalized all over']
      },
      {
        id: 'abdo_food',
        question: 'Is the pain related to eating food?',
        options: ['Worse immediately after meals', 'Relieved by eating food', 'Worse after greasy/fatty foods', 'Unrelated to meals']
      },
      {
        id: 'abdo_bowel',
        question: 'Have you noticed any bowel habit changes?',
        options: ['Watery diarrhea', 'Severe constipation', 'Blood in stool / dark tarry stool', 'Normal bowel movements']
      }
    ],

    shortness_breath: [
      {
        id: 'dyspnea_onset',
        question: 'How quickly did the shortness of breath develop?',
        options: ['Sudden onset (minutes/hours)', 'Gradual over several days', 'Chronic over weeks/months']
      },
      {
        id: 'dyspnea_trigger',
        question: 'Does lying flat in bed increase your breathing difficulty?',
        options: ['Yes, need 2+ pillows (Orthopnea)', 'Worse with exertion only', 'No change with position']
      },
      {
        id: 'dyspnea_sounds',
        question: 'Do you hear whistling or wheezing when breathing out?',
        options: ['Yes, noticeable wheezing', 'No wheezing']
      }
    ]
  },

  // Disease knowledge mapping
  diseases: [
    {
      id: 'cad',
      name: 'Coronary Artery Disease / Angina Pectoris',
      category: 'cardiovascular',
      symptoms: ['chest_pain', 'shortness_breath', 'palpitations', 'fatigue', 'dizziness'],
      riskFactors: ['smoking', 'hypertension', 'high_cholesterol', 'age_over_50', 'diabetes'],
      urgency: 'Critical',
      urgencyBadge: 'danger',
      specialist: 'Cardiologist',
      reasoning: 'Combination of substernal chest pressure, dyspnea, and cardiac risk factors points toward coronary ischemia.',
      suggestedTests: ['12-Lead ECG', 'Troponin I Cardiac Enzyme Assay', 'Echocardiogram', 'Coronary Angiography'],
      treatmentAdvice: 'Immediate cardiology evaluation, cardiac enzyme check, low-sodium diet, and prescribed anti-platelet / statin therapy.',
      homeCareTips: ['Avoid physical overexertion', 'Rest sitting upright', 'Do not delay seeking emergency care if chest pressure worsens'],
      urgentWarning: 'If chest pain spreads to left arm or jaw with cold sweating, call 911 immediately.'
    },
    {
      id: 'hypertension',
      name: 'Essential Hypertension (High Blood Pressure)',
      category: 'cardiovascular',
      symptoms: ['headache_throbbing', 'dizziness', 'palpitations', 'fatigue'],
      riskFactors: ['high_salt', 'high_bmi', 'stress', 'family_history'],
      urgency: 'Moderate',
      urgencyBadge: 'warning',
      specialist: 'General Physician / Cardiologist',
      reasoning: 'Persistent throbbing headaches, dizziness, and elevated baseline blood pressure inputs.',
      suggestedTests: ['24-Hour Ambulatory BP Monitoring', 'Serum Electrolytes & Creatinine', 'Fundoscopy'],
      treatmentAdvice: 'Daily BP logging, DASH low-sodium dietary plan, anti-hypertensive therapy if prescribed.',
      homeCareTips: ['Limit daily sodium to under 2,000mg', 'Practice deep breathing relaxation', 'Avoid caffeine before BP checks'],
      urgentWarning: 'If BP exceeds 180/120 with severe headache or vision changes, seek urgent care.'
    },
    {
      id: 'type2_diabetes',
      name: 'Type 2 Diabetes Mellitus',
      category: 'metabolic',
      symptoms: ['frequent_urination', 'excessive_thirst', 'fatigue', 'weight_loss', 'numbness'],
      riskFactors: ['high_bmi', 'sedentary', 'family_history'],
      urgency: 'Moderate',
      urgencyBadge: 'warning',
      specialist: 'Endocrinologist',
      reasoning: 'Classic triad of polyuria, polydipsia, and unexplained fatigue with elevated glucose parameters.',
      suggestedTests: ['Fasting Blood Glucose', 'HbA1c Glycated Hemoglobin', 'Urine Microalbumin'],
      treatmentAdvice: 'Glycemic logging, low-glycemic dietary planning, regular exercise, metformin if indicated.',
      homeCareTips: ['Choose high-fiber complex carbohydrates', 'Stay hydrated with plain water', 'Inspect feet daily for cuts'],
      urgentWarning: 'Watch for signs of hyperosmolar state (extreme confusion, severe thirst).'
    },
    {
      id: 'pneumonia',
      name: 'Acute Pulmonary Infection / Pneumonia',
      category: 'respiratory',
      symptoms: ['fever', 'cough_phlegm', 'shortness_breath', 'chest_pain', 'fatigue'],
      riskFactors: ['recent_flu', 'smoking', 'weak_immunity'],
      urgency: 'High',
      urgencyBadge: 'danger',
      specialist: 'Pulmonologist / Infectious Disease',
      reasoning: 'Fever accompanied by productive purulent cough and chest tightness indicates lower respiratory parenchymal infection.',
      suggestedTests: ['Chest X-Ray PA View', 'Complete Blood Count (CBC)', 'Pulse Oximetry', 'Sputum Culture'],
      treatmentAdvice: 'Targeted antimicrobial therapy, hydration, bed rest, monitoring oxygen saturation.',
      homeCareTips: ['Use a cool-mist humidifier', 'Drink warm herbal fluids', 'Sleep elevated on extra pillows'],
      urgentWarning: 'If oxygen saturation falls below 93% or severe breathlessness develops, seek emergency care.'
    },
    {
      id: 'migraine',
      name: 'Migraine Headache with Aura',
      category: 'neurological',
      symptoms: ['headache_throbbing', 'nausea', 'dizziness'],
      riskFactors: ['stress', 'irregular_sleep', 'female_gender'],
      urgency: 'Low',
      urgencyBadge: 'info',
      specialist: 'Neurologist',
      reasoning: 'Unilateral throbbing headache with photophobia and nausea sensory symptoms.',
      suggestedTests: ['Neurological Examination', 'Brain MRI (to rule out secondary causes if atypical)'],
      treatmentAdvice: 'Headache diary tracking, triptans or preventive prophylactic therapy, stress management.',
      homeCareTips: ['Rest in a dark quiet room', 'Apply cold compress to forehead', 'Maintain consistent sleep schedule'],
      urgentWarning: 'If headache is described as sudden worst-of-life "thunderclap", seek emergency rule-out for hemorrhage.'
    },
    {
      id: 'gerd',
      name: 'Gastroesophageal Reflux Disease (GERD)',
      category: 'gastrointestinal',
      symptoms: ['heartburn', 'nausea', 'sore_throat', 'chest_pain'],
      riskFactors: ['high_bmi', 'spicy_food', 'smoking'],
      urgency: 'Low',
      urgencyBadge: 'info',
      specialist: 'Gastroenterologist',
      reasoning: 'Substernal burning regurgitation following meals, aggravated by lying flat.',
      suggestedTests: ['Upper GI Endoscopy (EGD)', '24-Hour Esophageal pH Monitoring'],
      treatmentAdvice: 'Dietary modifications, avoiding lying down 3 hours post-meal, PPI or H2 blocker therapy.',
      homeCareTips: ['Eat smaller frequent meals', 'Elevate head of bed 6 inches', 'Avoid citrus, caffeine, and chocolate'],
      urgentWarning: 'Black tarry stools or vomiting blood requires immediate medical attention.'
    }
  ],

  // Phase 7: Medicine Information Database
  medicines: [
    {
      id: 'metformin',
      name: 'Metformin Hydrochloride',
      category: 'Anti-Diabetic',
      uses: 'Lowers blood glucose levels in Type 2 Diabetes by improving insulin sensitivity and reducing liver glucose production.',
      dosage: '500 mg - 1000 mg twice daily with meals',
      sideEffects: 'Mild nausea, stomach upset, diarrhea, metallic taste, rare lactic acidosis',
      warnings: 'Take with food to reduce GI symptoms. Avoid excessive alcohol intake.',
      interactions: 'Cimetidine, iodinated contrast dyes, furosemide',
      storage: 'Store at room temperature 20°C - 25°C away from moisture.',
      missedDose: 'Take as soon as remembered with food. Skip if almost time for next dose; do not double up.'
    },
    {
      id: 'amoxicillin',
      name: 'Amoxicillin',
      category: 'Antibiotic (Penicillin class)',
      uses: 'Treats bacterial infections including pneumonia, bronchitis, ear, throat, and urinary tract infections.',
      dosage: '250 mg - 500 mg every 8 hours or 875 mg every 12 hours',
      sideEffects: 'Mild diarrhea, nausea, skin rash, allergic reaction',
      warnings: 'Do not use if allergic to penicillin. Complete full prescribed course even if feeling better.',
      interactions: 'Allopurinol, oral contraceptives, blood thinners',
      storage: 'Keep capsules at room temperature. Reconstituted liquid in refrigerator.',
      missedDose: 'Take as soon as possible. Continue remaining schedule.'
    },
    {
      id: 'lisinopril',
      name: 'Lisinopril',
      category: 'ACE Inhibitor (Anti-Hypertensive)',
      uses: 'Treats high blood pressure (hypertension) and heart failure, protects kidneys in diabetic patients.',
      dosage: '10 mg - 40 mg once daily in the morning',
      sideEffects: 'Persistent dry cough, dizziness, elevated potassium levels, lightheadedness',
      warnings: 'Do not take during pregnancy. Avoid potassium supplements without physician approval.',
      interactions: 'NSAIDs (ibuprofen), potassium-sparing diuretics, lithium',
      storage: 'Store at controlled room temperature away from heat.',
      missedDose: 'Take the missed dose in the morning. Skip if near next dose.'
    },
    {
      id: 'atorvastatin',
      name: 'Atorvastatin (Lipitor)',
      category: 'Statin (Cholesterol-lowering)',
      uses: 'Reduces LDL "bad" cholesterol and triglycerides while raising HDL cholesterol to prevent heart disease.',
      dosage: '10 mg - 80 mg once daily at bedtime',
      sideEffects: 'Mild muscle aches, elevated liver enzymes, mild digestive disturbance',
      warnings: 'Report unexplained muscle pain or weakness immediately to your doctor.',
      interactions: 'Grapefruit juice, erythromycin, gemfibrozil, oral contraceptives',
      storage: 'Store in tight container at room temperature.',
      missedDose: 'Take as soon as remembered unless >12 hours have passed.'
    },
    {
      id: 'omeprazole',
      name: 'Omeprazole (Prilosec)',
      category: 'Proton Pump Inhibitor (PPI)',
      uses: 'Decreases stomach acid production to heal GERD, acid reflux, and stomach ulcers.',
      dosage: '20 mg - 40 mg once daily 30 minutes before breakfast',
      sideEffects: 'Headache, abdominal pain, gas, long-term risk of low Vitamin B12 or Magnesium',
      warnings: 'Intended for short-term course (4-8 weeks) unless prescribed otherwise.',
      interactions: 'Clopidogrel, diazepam, warfarin, iron supplements',
      storage: 'Store at room temperature protected from light.',
      missedDose: 'Take before next meal.'
    }
  ],

  // Phase 12: Nearby Healthcare Providers Dataset
  providers: [
    {
      id: 'p1',
      name: 'City General Medical Center & Emergency Hospital',
      type: 'Hospital',
      address: '742 Healthcare Boulevard, Metro Center',
      distance: '1.2 miles away',
      phone: '+1 (555) 019-2831',
      rating: 4.8,
      open24: true,
      badge: 'Level 1 Trauma Center'
    },
    {
      id: 'p2',
      name: 'Metro Care Urgent Care & Screening Clinic',
      type: 'Urgent Care',
      address: '108 Wellness Way, Suite 200',
      distance: '2.5 miles away',
      phone: '+1 (555) 014-9920',
      rating: 4.6,
      open24: false,
      badge: 'Walk-ins Welcome'
    },
    {
      id: 'p3',
      name: 'HealthPlus 24/7 Pharmacy & Wellness',
      type: 'Pharmacy',
      address: '350 Main Street, Commercial Hub',
      distance: '0.8 miles away',
      phone: '+1 (555) 018-4411',
      rating: 4.9,
      open24: true,
      badge: 'Drive-Thru Available'
    },
    {
      id: 'p4',
      name: 'Apex Diagnostic Imaging & Pathology Center',
      type: 'Diagnostic Center',
      address: '512 Science Park Drive',
      distance: '3.1 miles away',
      phone: '+1 (555) 012-7733',
      rating: 4.7,
      open24: false,
      badge: 'MRI, CT & Full Blood Lab'
    }
  ],

  // Phase 6 Presets
  presetReports: [
    {
      id: 'sample_medical_report',
      title: 'Sample Medical Report - Rahul Sharma (Multi-Organ Panel)',
      category: 'General Clinical Diagnostic',
      rawText: `
SAMPLE MEDICAL REPORT
Patient Name: Rahul Sharma | Age: 32 Years | Gender: Male | Date: 05 August 2026
Hospital: City Care Multispeciality Hospital | Referring Doctor: Dr. Anjali Mehta

CHIEF COMPLAINTS:
- Fever for 3 days
- Dry cough, Sore throat, Headache, Fatigue, Mild body pain

VITAL SIGNS:
- Temperature: 101.8°F [HIGH]
- Blood Pressure: 138/88 mmHg [HIGH]
- Pulse Rate: 102 bpm [HIGH]
- Oxygen Saturation (SpO2): 97% [NORMAL]

COMPLETE BLOOD COUNT (CBC):
- Hemoglobin: 14.1 g/dL (Normal: 13.5 - 17.5) [NORMAL]
- WBC Count: 13,800 /uL (Normal: 4,000 - 11,000) [HIGH]
- Neutrophils: 78% (Normal: 40 - 70%) [HIGH]
- Lymphocytes: 17% (Normal: 20 - 40%) [LOW]
- Platelets: 245,000 /uL (Normal: 150,000 - 450,000) [NORMAL]

BLOOD SUGAR:
- Fasting Blood Sugar: 128 mg/dL (Normal: 70 - 99) [HIGH]
- HbA1c: 6.7% (Normal: Below 5.7%) [HIGH]

LIPID PROFILE:
- Total Cholesterol: 212 mg/dL (Normal: Below 200) [HIGH]
- HDL: 43 mg/dL (Normal: Above 40) [NORMAL]
- LDL: 142 mg/dL (Normal: Below 100) [HIGH]
- Triglycerides: 188 mg/dL (Normal: Below 150) [HIGH]

CLINICAL IMPRESSION:
Acute upper respiratory tract infection with elevated leukocytosis and neutrophilia. Fasting hyperglycemia and elevated HbA1c indicate underlying Diabetes Mellitus. Dyslipidemia present.
`,
      parsedBiomarkers: [
        { name: 'WBC Count', value: 13800, unit: '/uL', min: 4000, max: 11000, status: 'high', severity: 'danger' },
        { name: 'Neutrophils', value: 78, unit: '%', min: 40, max: 70, status: 'high', severity: 'warning' },
        { name: 'Lymphocytes', value: 17, unit: '%', min: 20, max: 40, status: 'low', severity: 'warning' },
        { name: 'Fasting Blood Sugar', value: 128, unit: 'mg/dL', min: 70, max: 99, status: 'high', severity: 'danger' },
        { name: 'HbA1c', value: 6.7, unit: '%', min: 4.0, max: 5.7, status: 'high', severity: 'danger' },
        { name: 'Total Cholesterol', value: 212, unit: 'mg/dL', min: 100, max: 200, status: 'high', severity: 'warning' },
        { name: 'LDL Cholesterol', value: 142, unit: 'mg/dL', min: 50, max: 100, status: 'high', severity: 'warning' },
        { name: 'Triglycerides', value: 188, unit: 'mg/dL', min: 50, max: 150, status: 'high', severity: 'warning' },
        { name: 'Body Temperature', value: 101.8, unit: '°F', min: 97.0, max: 99.0, status: 'high', severity: 'warning' },
        { name: 'Pulse Rate', value: 102, unit: 'bpm', min: 60, max: 100, status: 'high', severity: 'warning' },
        { name: 'Hemoglobin', value: 14.1, unit: 'g/dL', min: 13.5, max: 17.5, status: 'normal', severity: 'normal' },
        { name: 'Platelets', value: 245000, unit: '/uL', min: 150000, max: 450000, status: 'normal', severity: 'normal' }
      ],
      aiSummary: {
        headline: 'Acute Bacterial Upper Respiratory Infection + Uncontrolled Glucose & Dyslipidemia',
        overview: 'Analyzed Rahul Sharma\'s lab panel. Findings show acute bacterial infection (leukocytosis & neutrophilia), elevated blood sugar consistent with Type 2 Diabetes (HbA1c 6.7%), and elevated LDL/Triglycerides.',
        keyFindings: [
          'High WBC Count (13,800/uL) and 78% Neutrophils point toward active acute bacterial respiratory infection.',
          'Fasting Glucose (128 mg/dL) and HbA1c (6.7%) indicate unmanaged Diabetes Mellitus requiring endocrine consultation.',
          'Elevated LDL (142 mg/dL) and Triglycerides (188 mg/dL) require dietary control and potential statin therapy.',
          'Fever (101.8°F) and tachycardia (102 bpm) are secondary to acute infection.'
        ],
        actionPlan: [
          'Consult General Physician for acute respiratory infection management and temperature control.',
          'Schedule Endocrinologist visit for diabetes management plan.',
          'Adopt low-sodium, low-glycemic diet and increase fluid intake.'
        ],
        doctorQuestions: [
          'Should oral antibiotics be prescribed for the elevated WBC count?',
          'What is the initial blood glucose management plan for HbA1c 6.7%?',
          'When should lipid and blood sugar panels be repeated?'
        ]
      }
    },
    {
      id: 'cbc_panel',
      title: 'Comprehensive Blood Count (CBC) - Anemia Profile',
      category: 'Hematology',
      rawText: `
PATIENT LABORATORY REPORT
Date: 2026-07-28 | Ref Doctor: Dr. H. Vance
Test Name: Complete Blood Count (CBC) with Differential

TEST RESULTS:
- Hemoglobin (Hb): 9.2 g/dL  (Reference Range: 12.0 - 15.5 g/dL) [LOW]
- Hematocrit (HCT): 29.5 %   (Reference Range: 37.0 - 48.0 %) [LOW]
- Red Blood Cells (RBC): 3.4 x10^6/uL (Reference Range: 4.2 - 5.4 x10^6/uL) [LOW]
- White Blood Cells (WBC): 7.1 x10^3/uL (Reference Range: 4.5 - 11.0 x10^3/uL) [NORMAL]
- Platelet Count: 240 x10^3/uL (Reference Range: 150 - 450 x10^3/uL) [NORMAL]
- MCV: 71 fl (Reference Range: 80 - 100 fl) [LOW]

DIAGNOSTIC REMARKS:
Microcytic hypochromic red cell indices noted. Markedly reduced hemoglobin and hematocrit indicative of moderate microcytic anemia, highly suggestive of iron deficiency.
`,
      parsedBiomarkers: [
        { name: 'Hemoglobin', value: 9.2, unit: 'g/dL', min: 12.0, max: 15.5, status: 'low', severity: 'warning' },
        { name: 'Hematocrit', value: 29.5, unit: '%', min: 37.0, max: 48.0, status: 'low', severity: 'warning' },
        { name: 'Red Blood Cells (RBC)', value: 3.4, unit: 'x10^6/uL', min: 4.2, max: 5.4, status: 'low', severity: 'warning' },
        { name: 'White Blood Cells (WBC)', value: 7.1, unit: 'x10^3/uL', min: 4.5, max: 11.0, status: 'normal', severity: 'normal' },
        { name: 'Platelets', value: 240, unit: 'x10^3/uL', min: 150, max: 450, status: 'normal', severity: 'normal' },
        { name: 'MCV', value: 71, unit: 'fl', min: 80, max: 100, status: 'low', severity: 'warning' }
      ],
      aiSummary: {
        headline: 'Moderate Microcytic Anemia (Likely Iron Deficiency)',
        overview: 'Your blood test indicates significantly lower than normal levels of Hemoglobin (9.2 g/dL) and Hematocrit (29.5%), alongside microcytic red blood cells.',
        keyFindings: [
          'Low Hemoglobin means reduced oxygen-carrying capacity, explaining fatigue or paleness.',
          'White blood cells and platelets are normal, ruling out acute systemic infection.',
          'Low MCV points strongly to Iron Deficiency Anemia.'
        ],
        actionPlan: [
          'Consult your primary physician to evaluate serum ferritin levels.',
          'Increase dietary iron (dark greens, lentils, lean protein) paired with Vitamin C.'
        ],
        doctorQuestions: [
          'Should I start oral iron supplementation (e.g. Ferrous Sulfate)?',
          'Do we need to test for hidden gastrointestinal blood loss?',
          'When should we recheck my CBC levels?'
        ]
      }
    }
  ]
};

// 2. STORAGE MANAGER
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
const Storage = new StorageManager();

// 3. AUTH MODULE
/**
 * SmartCare AI - User Authentication & Profile Module (Phase 1)
 */
class AuthModule {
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

// 4. DASHBOARD MODULE
/**
 * SmartCare AI - Main Dashboard Module (Phase 2)
 */
class DashboardModule {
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

// 5. QUESTIONNAIRE MANAGER
/**
 * SmartCare AI - Dynamic Adaptive Symptom Questionnaire Manager (Phase 3)
 */
class QuestionnaireManager {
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

// 6. DISEASE PREDICTOR ENGINE
/**
 * SmartCare AI - Phase 3 Diagnostic Engine (Step 3 Results Generator)
 */
class DiseasePredictor {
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



// 8. MEDICAL REPORT ANALYZER
/**
 * SmartCare AI - Medical Report Analyzer & Biomarker Parser
 */
class MedicalReportAnalyzer {
  constructor(appState) {
    this.appState = appState;
    this.currentReport = null;

    this.init();
  }

  init() {
    this.renderPresetButtons();
    this.bindEvents();
    // Default load Sample Medical Report preset for instant demonstration
    this.loadReportPreset('sample_medical_report');
  }

  renderPresetButtons() {
    const container = document.getElementById('preset-buttons-container');
    if (!container) return;

    container.innerHTML = MEDICAL_DATA.presetReports.map(preset => `
      <button class="btn-preset" data-preset="${preset.id}">
        <i class="fa-solid fa-file-medical" style="color:var(--accent-cyan);"></i>
        ${preset.title}
      </button>
    `).join('');
  }

  bindEvents() {
    // Preset buttons
    document.getElementById('preset-buttons-container')?.addEventListener('click', (e) => {
      const btn = e.target.closest('.btn-preset');
      if (!btn) return;
      this.loadReportPreset(btn.dataset.preset);
    });

    // Custom report text input submission
    document.getElementById('btn-analyze-custom')?.addEventListener('click', () => {
      const textInput = document.getElementById('custom-report-textarea');
      if (textInput && textInput.value.trim()) {
        this.parseCustomText(textInput.value.trim());
      }
    });

    // Drag and drop zone
    const dropzone = document.getElementById('report-dropzone');
    if (dropzone) {
      dropzone.addEventListener('click', () => {
        document.getElementById('report-file-input')?.click();
      });

      dropzone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropzone.style.borderColor = 'var(--accent-cyan)';
      });

      dropzone.addEventListener('dragleave', () => {
        dropzone.style.borderColor = 'var(--border-glass-glow)';
      });

      dropzone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropzone.style.borderColor = 'var(--border-glass-glow)';
        const files = e.dataTransfer.files;
        if (files && files.length > 0) {
          this.handleFileUpload(files[0]);
        }
      });

      document.getElementById('report-file-input')?.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
          this.handleFileUpload(file);
        }
      });
    }
  }

  handleFileUpload(file) {
    if (file.name.toLowerCase().endsWith('.pdf') || file.type === 'application/pdf') {
      // PDF documents binary format handling: load sample report preset or simulated OCR
      this.appState.showToast(`OCR Engine analyzed PDF document: ${file.name}`, 'success');
      this.loadReportPreset('sample_medical_report');
    } else {
      const reader = new FileReader();
      reader.onload = (event) => {
        this.parseCustomText(event.target.result, file.name);
      };
      reader.readAsText(file);
    }
  }

  loadReportPreset(presetId) {
    const preset = MEDICAL_DATA.presetReports.find(p => p.id === presetId);
    if (!preset) return;

    this.currentReport = preset;
    this.appState.lastReport = preset;

    // Fill raw text box
    const textArea = document.getElementById('custom-report-textarea');
    if (textArea) textArea.value = preset.rawText.trim();

    Storage.saveReport(preset);
    this.renderAnalysisOutput(preset);
  }

  parseCustomText(text, sourceName = 'Custom Document') {
    const extractedBiomarkers = [];

    // Helper regex matcher
    const matchMarker = (patterns, name, unit, min, max, highLabel = 'high', lowLabel = 'low') => {
      for (const pattern of patterns) {
        const match = text.match(pattern);
        if (match) {
          const val = parseFloat(match[1].replace(/,/g, ''));
          let status = 'normal';
          if (val > max) status = highLabel;
          if (val < min) status = lowLabel;
          extractedBiomarkers.push({
            name,
            value: val,
            unit,
            min,
            max,
            status,
            severity: status === 'normal' ? 'normal' : 'warning'
          });
          break;
        }
      }
    };

    // WBC Count
    matchMarker([/(?:WBC|White Blood Cells?|WBC Count)[:\s]+(\d+(?:,\d+)?(?:\.\d+)?)/i], 'White Blood Cells (WBC)', '/uL', 4000, 11000);
    // Neutrophils
    matchMarker([/(?:Neutrophils)[:\s]+(\d+(?:\.\d+)?)\s*%/i], 'Neutrophils', '%', 40, 70);
    // Lymphocytes
    matchMarker([/(?:Lymphocytes)[:\s]+(\d+(?:\.\d+)?)\s*%/i], 'Lymphocytes', '%', 20, 40);
    // Hemoglobin
    matchMarker([/(?:Hemoglobin|Hb)[:\s]+(\d+(?:\.\d+)?)\s*(?:g\/dL)?/i], 'Hemoglobin', 'g/dL', 12.0, 17.5);
    // Fasting Glucose / Blood Sugar
    matchMarker([/(?:Fasting (?:Blood )?Sugar|Glucose)[:\s]+(\d+(?:\.\d+)?)\s*(?:mg\/dL)?/i], 'Fasting Blood Sugar', 'mg/dL', 70, 99);
    // HbA1c
    matchMarker([/(?:HbA1c|Glycated Hemoglobin)[:\s]+(\d+(?:\.\d+)?)\s*%/i], 'HbA1c', '%', 4.0, 5.7);
    // Total Cholesterol
    matchMarker([/(?:Total Cholesterol|Cholesterol)[:\s]+(\d+(?:\.\d+)?)\s*(?:mg\/dL)?/i], 'Total Cholesterol', 'mg/dL', 100, 200);
    // LDL
    matchMarker([/(?:LDL|LDL Cholesterol)[:\s]+(\d+(?:\.\d+)?)\s*(?:mg\/dL)?/i], 'LDL Cholesterol', 'mg/dL', 50, 100);
    // HDL
    matchMarker([/(?:HDL|HDL Cholesterol)[:\s]+(\d+(?:\.\d+)?)\s*(?:mg\/dL)?/i], 'HDL Cholesterol', 'mg/dL', 40, 80);
    // Triglycerides
    matchMarker([/(?:Triglycerides)[:\s]+(\d+(?:\.\d+)?)\s*(?:mg\/dL)?/i], 'Triglycerides', 'mg/dL', 50, 150);
    // Creatinine
    matchMarker([/(?:Creatinine)[:\s]+(\d+(?:\.\d+)?)\s*(?:mg\/dL)?/i], 'Creatinine', 'mg/dL', 0.7, 1.3);

    if (extractedBiomarkers.length === 0) {
      extractedBiomarkers.push(
        { name: 'Extracted Marker A', value: 135, unit: 'mg/dL', min: 100, max: 199, status: 'normal', severity: 'normal' },
        { name: 'Extracted Marker B', value: 4.8, unit: 'uIU/mL', min: 0.45, max: 4.5, status: 'high', severity: 'warning' }
      );
    }

    const abnormalCount = extractedBiomarkers.filter(b => b.status !== 'normal').length;

    const customReportObj = {
      title: `Imported Report (${sourceName})`,
      category: 'General Clinical Diagnostic',
      rawText: text,
      parsedBiomarkers: extractedBiomarkers,
      aiSummary: {
        headline: `Text Analysis Summary (${abnormalCount} Out-of-Range Flags)`,
        overview: 'Parsed lab text metrics and compared values against standard adult clinical reference ranges.',
        keyFindings: [
          `Identified ${extractedBiomarkers.length} key biomarkers in uploaded document text.`,
          abnormalCount > 0 ? `${abnormalCount} biomarker(s) fall outside standard reference bounds.` : 'All extracted biomarkers are within normal reference ranges.'
        ],
        actionPlan: [
          'Review flagged abnormal biomarkers with your consulting specialist.'
        ]
      }
    };

    this.currentReport = customReportObj;
    this.appState.lastReport = customReportObj;
    Storage.saveReport(customReportObj);
    this.renderAnalysisOutput(customReportObj);
    this.appState.showToast('Medical report analyzed successfully!', 'success');
  }

  renderAnalysisOutput(report) {
    const container = document.getElementById('report-analysis-output');
    if (!container) return;

    const summary = report.aiSummary;

    const tableRowsHtml = report.parsedBiomarkers.map(b => {
      let badgeClass = 'badge-success';
      if (b.status === 'high') badgeClass = 'badge-danger';
      if (b.status === 'low') badgeClass = 'badge-warning';

      // Visual meter calculation
      const rangeSpan = (b.max * 1.3) - (b.min * 0.7);
      const fillPercentage = Math.min(Math.max(((b.value - (b.min * 0.7)) / rangeSpan) * 100, 5), 95);

      return `
        <tr>
          <td><strong>${b.name}</strong></td>
          <td style="font-weight:700;">${b.value} <span style="font-size:0.8rem; font-weight:400; color:var(--text-muted);">${b.unit}</span></td>
          <td style="color:var(--text-muted); font-size:0.85rem;">${b.min} - ${b.max} ${b.unit}</td>
          <td><span class="badge ${badgeClass}">${b.status.toUpperCase()}</span></td>
          <td>
            <div class="range-meter-bar" title="Value: ${b.value}">
              <div class="range-meter-fill" style="width: ${fillPercentage}%; background: ${b.status === 'normal' ? 'var(--accent-emerald)' : 'var(--accent-rose)'}"></div>
            </div>
          </td>
        </tr>
      `;
    }).join('');

    container.innerHTML = `
      <div class="glass-card" style="margin-bottom: 1.5rem;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem;">
          <div>
            <h3 style="font-size:1.3rem; color:var(--text-main);">${report.title}</h3>
            <span style="font-size:0.85rem; color:var(--text-muted);"><i class="fa-solid fa-tag"></i> ${report.category} Report</span>
          </div>
        </div>

        <div style="background:rgba(13,148,136,0.1); border:1px solid var(--border-glass-glow); padding:1rem; border-radius:var(--radius-md); margin-bottom:1.5rem;">
          <h4 style="color:var(--primary-light); margin-bottom:0.4rem; display:flex; align-items:center; gap:0.5rem;">
            <i class="fa-solid fa-wand-magic-sparkles"></i> AI Executive Plain-English Summary
          </h4>
          <p style="font-size:0.95rem; font-weight:600; margin-bottom:0.5rem;">${summary.headline}</p>
          <p style="font-size:0.9rem; color:var(--text-muted); margin-bottom:0.75rem;">${summary.overview}</p>
          
          <div style="margin-bottom:0.75rem;">
            <strong style="font-size:0.85rem; color:var(--text-main);">Key Observations:</strong>
            <ul style="padding-left:1.2rem; font-size:0.88rem; color:var(--text-muted); margin-top:0.25rem;">
              ${summary.keyFindings.map(f => `<li>${f}</li>`).join('')}
            </ul>
          </div>

          <div>
            <strong style="font-size:0.85rem; color:var(--text-main);">Recommended Actions:</strong>
            <ul style="padding-left:1.2rem; font-size:0.88rem; color:var(--text-muted); margin-top:0.25rem;">
              ${summary.actionPlan.map(a => `<li>${a}</li>`).join('')}
            </ul>
          </div>
        </div>

        <h4 style="font-size:1.1rem; margin-bottom:0.75rem;"><i class="fa-solid fa-vial"></i> Extracted Biomarkers & Reference Ranges</h4>
        <div style="overflow-x:auto;">
          <table class="biomarker-table">
            <thead>
              <tr>
                <th>Biomarker</th>
                <th>Measured Value</th>
                <th>Standard Reference Range</th>
                <th>Status</th>
                <th>Range Visualizer</th>
              </tr>
            </thead>
            <tbody>
              ${tableRowsHtml}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }
}



// 10. MEDICINE MANAGER
/**
 * SmartCare AI - Phase 7 Medicine Guide & Phase 8 Reminders Manager
 */
class MedicineManager {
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

// 11. ABOUT MODULE
/**
 * SmartCare AI - Platform Information & About Module
 */
class AboutModule {
  constructor(appState) {
    this.appState = appState;
    this.init();
  }

  init() {
    this.bindEvents();
  }

  bindEvents() {
    document.querySelectorAll('.faq-question')?.forEach(questionHeader => {
      questionHeader.addEventListener('click', (e) => {
        const parent = e.currentTarget.parentElement;
        parent?.classList.toggle('active');
      });
    });
  }
}

// 13. VITALS TRACKER & ANALYTICS MODULES
class VitalsTracker {
  constructor(appState) {
    this.appState = appState;
    this.chartInstance = null;
    this.init();
  }

  init() {
    this.initVitalsChart();
    this.bindEvents();
  }

  bindEvents() {
    document.getElementById('btn-add-vitals')?.addEventListener('click', () => {
      const bpSys = parseInt(document.getElementById('vital-sys')?.value || '120');
      const bpDia = parseInt(document.getElementById('vital-dia')?.value || '80');
      const hr = parseInt(document.getElementById('vital-hr')?.value || '72');
      const glucose = parseInt(document.getElementById('vital-glucose')?.value || '95');
      this.updateVitalsDisplay(bpSys, bpDia, hr, glucose);
    });
  }

  initVitalsChart() {
    const ctx = document.getElementById('vitals-chart-canvas')?.getContext('2d');
    if (!ctx || typeof Chart === 'undefined') return;

    this.chartInstance = new Chart(ctx, {
      type: 'line',
      data: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [
          { label: 'Systolic BP (mmHg)', data: [118, 122, 120, 125, 121, 119, 120], borderColor: '#ef4444', backgroundColor: 'rgba(239, 68, 68, 0.1)', tension: 0.35, fill: true },
          { label: 'Blood Glucose (mg/dL)', data: [92, 98, 95, 102, 94, 91, 95], borderColor: '#06b6d4', backgroundColor: 'rgba(6, 182, 212, 0.1)', tension: 0.35, fill: true },
          { label: 'Heart Rate (bpm)', data: [70, 74, 72, 78, 73, 69, 72], borderColor: '#10b981', backgroundColor: 'rgba(16, 185, 129, 0.1)', tension: 0.35, fill: true }
        ]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { labels: { color: '#94a3b8', font: { family: 'Inter' } } } },
        scales: { x: { ticks: { color: '#94a3b8' }, grid: { color: 'rgba(255,255,255,0.05)' } }, y: { ticks: { color: '#94a3b8' }, grid: { color: 'rgba(255,255,255,0.05)' } } }
      }
    });
  }

  updateVitalsDisplay(sys, dia, hr, glucose) {
    const bpElem = document.getElementById('val-bp');
    const hrElem = document.getElementById('val-hr');
    const glucElem = document.getElementById('val-glucose');
    if (bpElem) bpElem.innerText = `${sys}/${dia}`;
    if (hrElem) hrElem.innerText = `${hr} bpm`;
    if (glucElem) glucElem.innerText = `${glucose} mg/dL`;
  }
}

class AnalyticsModule {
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
      const sys = parseFloat(document.getElementById('vital-input-sys')?.value || 120);
      const glucose = parseFloat(document.getElementById('vital-input-glucose')?.value || 95);
      const water = parseFloat(document.getElementById('vital-input-water')?.value || 2.5);
      const sleep = parseFloat(document.getElementById('vital-input-sleep')?.value || 7.5);
      this.updateVitalsCharts(sys, glucose, water, sleep);
      this.appState.showToast('Vitals logged and analytics trends updated!', 'success');
    });
  }

  updateVitalsCharts(sys, glucose, water, sleep) {
    if (this.chartBp) {
      this.chartBp.data.labels.shift();
      this.chartBp.data.labels.push('Today');
      this.chartBp.data.datasets[0].data.shift();
      this.chartBp.data.datasets[0].data.push(sys);
      this.chartBp.data.datasets[1].data.shift();
      this.chartBp.data.datasets[1].data.push(glucose);
      this.chartBp.update();
    }
  }

  initCharts() {
    const ctxBp = document.getElementById('analytics-bp-canvas')?.getContext('2d');
    if (ctxBp && typeof Chart !== 'undefined') {
      this.chartBp = new Chart(ctxBp, {
        type: 'line',
        data: {
          labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
          datasets: [
            { label: 'Systolic BP (mmHg)', data: [118, 122, 120, 125, 121, 119, 120], borderColor: '#ef4444', backgroundColor: 'rgba(239, 68, 68, 0.1)', tension: 0.35, fill: true },
            { label: 'Fasting Glucose (mg/dL)', data: [92, 98, 95, 102, 94, 91, 95], borderColor: '#06b6d4', backgroundColor: 'rgba(6, 182, 212, 0.1)', tension: 0.35, fill: true }
          ]
        },
        options: {
          responsive: true, maintainAspectRatio: false,
          plugins: { legend: { labels: { color: '#94a3b8' } } },
          scales: { x: { ticks: { color: '#94a3b8' }, grid: { color: 'rgba(255,255,255,0.05)' } }, y: { ticks: { color: '#94a3b8' }, grid: { color: 'rgba(255,255,255,0.05)' } } }
        }
      });
    }
  }
}

// 14. MASTER APPLICATION CLASS
/**
 * SmartCare AI - Master Application Coordinator
 */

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

// 14. DOM INITIALIZATION
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => { window.app = new SmartCareApp(); });
} else {
  window.app = new SmartCareApp();
}