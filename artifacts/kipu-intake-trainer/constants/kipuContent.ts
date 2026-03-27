export type QuizQuestion = {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

export type ChecklistItem = {
  id: string;
  label: string;
  description?: string;
  required: boolean;
};

export type Checklist = {
  id: string;
  title: string;
  description: string;
  icon: string;
  items: ChecklistItem[];
};

export type GlossaryTerm = {
  id: string;
  term: string;
  definition: string;
  category: string;
};

export type StepGuide = {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: string;
  steps: {
    stepNumber: number;
    title: string;
    detail: string;
    tip?: string;
  }[];
};

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    id: "g1",
    term: "Kipu",
    definition: "An Electronic Medical Record (EMR) system widely used in behavioral health, addiction treatment, and mental health facilities for documentation and patient management.",
    category: "System",
  },
  {
    id: "g2",
    term: "Census",
    definition: "The current list of all active patients in the facility. The census shows who is admitted, their program, location (bed/room), and admission date.",
    category: "Core Concept",
  },
  {
    id: "g3",
    term: "Admission",
    definition: "The process of officially enrolling a patient into the facility's treatment program, including completing intake paperwork, insurance verification, and initial assessments.",
    category: "Intake",
  },
  {
    id: "g4",
    term: "ASAM Criteria",
    definition: "American Society of Addiction Medicine criteria — a standardized framework used to determine the appropriate level of care for patients with substance use disorders.",
    category: "Clinical",
  },
  {
    id: "g5",
    term: "LOC",
    definition: "Level of Care — refers to the intensity of treatment a patient receives, such as Detox, Residential (RTC), Partial Hospitalization (PHP), or Intensive Outpatient (IOP).",
    category: "Clinical",
  },
  {
    id: "g6",
    term: "VOB",
    definition: "Verification of Benefits — the process of confirming a patient's insurance coverage, benefits, deductibles, and what the insurer will cover for treatment.",
    category: "Insurance",
  },
  {
    id: "g7",
    term: "PA",
    definition: "Prior Authorization — approval from an insurance company required before certain treatments or services can be provided and billed.",
    category: "Insurance",
  },
  {
    id: "g8",
    term: "Utilization Review (UR)",
    definition: "Ongoing evaluation of the medical necessity of a patient's stay. UR coordinators communicate with insurance companies to get continued stay authorizations.",
    category: "Insurance",
  },
  {
    id: "g9",
    term: "Biopsychosocial",
    definition: "A comprehensive intake assessment evaluating biological, psychological, and social factors affecting a patient's health and addiction.",
    category: "Clinical",
  },
  {
    id: "g10",
    term: "CIWA",
    definition: "Clinical Institute Withdrawal Assessment — a scale used to assess the severity of alcohol withdrawal symptoms and guide treatment.",
    category: "Clinical",
  },
  {
    id: "g11",
    term: "COWS",
    definition: "Clinical Opiate Withdrawal Scale — a tool used to measure the severity of opioid withdrawal symptoms in patients.",
    category: "Clinical",
  },
  {
    id: "g12",
    term: "MAT",
    definition: "Medication-Assisted Treatment — use of FDA-approved medications (like Suboxone, Vivitrol, or Methadone) combined with counseling for addiction treatment.",
    category: "Clinical",
  },
  {
    id: "g13",
    term: "Co-occurring Disorder",
    definition: "When a patient has both a substance use disorder and a mental health disorder simultaneously (e.g., addiction + depression). Also called a dual diagnosis.",
    category: "Clinical",
  },
  {
    id: "g14",
    term: "Discharge Planning",
    definition: "The process of preparing a patient for safe transition out of treatment, including step-down care, aftercare planning, housing, and support resources.",
    category: "Discharge",
  },
  {
    id: "g15",
    term: "ROI",
    definition: "Release of Information — a HIPAA-compliant signed consent form authorizing the facility to share a patient's medical information with specified third parties.",
    category: "Legal/Compliance",
  },
  {
    id: "g16",
    term: "HIPAA",
    definition: "Health Insurance Portability and Accountability Act — federal law protecting the privacy and security of patients' medical information.",
    category: "Legal/Compliance",
  },
  {
    id: "g17",
    term: "42 CFR Part 2",
    definition: "Federal regulations providing extra confidentiality protections for substance use disorder records, beyond standard HIPAA requirements.",
    category: "Legal/Compliance",
  },
  {
    id: "g18",
    term: "Collateral Contact",
    definition: "Communication with family members, significant others, or other parties involved in the patient's care and recovery support.",
    category: "Intake",
  },
  {
    id: "g19",
    term: "Detox",
    definition: "Medical detoxification — the supervised process of safely managing acute withdrawal from substances with medical monitoring and medication.",
    category: "Level of Care",
  },
  {
    id: "g20",
    term: "RTC",
    definition: "Residential Treatment Center — a 24-hour structured living environment where patients receive intensive treatment services.",
    category: "Level of Care",
  },
  {
    id: "g21",
    term: "PHP",
    definition: "Partial Hospitalization Program — structured treatment for 5-6 hours per day, 5-7 days per week, without overnight stays.",
    category: "Level of Care",
  },
  {
    id: "g22",
    term: "IOP",
    definition: "Intensive Outpatient Program — treatment 3-4 hours per day, 3-5 days per week, allowing patients to live at home.",
    category: "Level of Care",
  },
  {
    id: "g23",
    term: "NOA",
    definition: "Notice of Admission — formal notification to an insurance company that a patient has been admitted, often required within 24-48 hours.",
    category: "Insurance",
  },
  {
    id: "g24",
    term: "Auth Number",
    definition: "Authorization Number — the confirmation number provided by an insurance company approving a specific number of days/sessions of treatment.",
    category: "Insurance",
  },
  {
    id: "g25",
    term: "Intake Assessment",
    definition: "The initial comprehensive evaluation of a patient covering medical history, substance use history, mental health history, and social history.",
    category: "Intake",
  },
  {
    id: "g26",
    term: "Treatment Plan",
    definition: "A written document outlining patient goals, objectives, interventions, and timelines for treatment, typically completed by the clinical team.",
    category: "Clinical",
  },
  {
    id: "g27",
    term: "Progress Notes",
    definition: "Clinical documentation written by therapists and counselors after group or individual sessions, describing patient participation and progress.",
    category: "Documentation",
  },
  {
    id: "g28",
    term: "Nursing Notes",
    definition: "Documentation by nursing staff recording vital signs, medication administration, patient observations, and medical concerns.",
    category: "Documentation",
  },
];

export const STEP_GUIDES: StepGuide[] = [
  {
    id: "s1",
    title: "New Patient Admission",
    description: "Complete walkthrough of admitting a new patient in Kipu",
    icon: "user-plus",
    category: "Admissions",
    steps: [
      {
        stepNumber: 1,
        title: "Receive Referral / Inquiry",
        detail: "Answer the incoming call or receive referral form. Gather basic information: patient name, date of birth, insurance, reason for seeking treatment, and callback number.",
        tip: "Use the Kipu Admissions module. Navigate to Admissions > New Inquiry to log the call.",
      },
      {
        stepNumber: 2,
        title: "Verify Insurance (VOB)",
        detail: "Call the insurance provider's provider services line (found on back of insurance card) or use an online portal to verify benefits for behavioral health / substance use treatment.",
        tip: "Document deductible, co-pay, co-insurance, out-of-pocket max, in-network vs out-of-network, and any prior auth requirements in the patient record.",
      },
      {
        stepNumber: 3,
        title: "Clinical Pre-Screen",
        detail: "Conduct a phone assessment to determine if the patient meets clinical criteria for your program's level of care. Ask about substances used, last use, quantity, withdrawal symptoms, and mental health history.",
        tip: "If patient is medically complex or has severe withdrawal history, loop in the clinical team or medical director before confirming admission.",
      },
      {
        stepNumber: 4,
        title: "Confirm Bed Availability",
        detail: "Check the Kipu Census to confirm there is an available bed/room appropriate for the patient. Consider gender-specific wings, detox vs. residential beds, and any medical needs.",
        tip: "Navigate to Census > View Bed Board to see current availability across all units.",
      },
      {
        stepNumber: 5,
        title: "Create Patient Profile",
        detail: "In Kipu, go to Patients > New Patient. Enter all demographic information: full legal name, DOB, address, phone, emergency contact, insurance details, and referral source.",
        tip: "Double-check the patient's name spelling and DOB — errors here cause billing problems and can confuse insurance authorizations.",
      },
      {
        stepNumber: 6,
        title: "Assign Episode / Admission",
        detail: "Create a new episode of care for the patient. Set the program (Detox, RTC, PHP, IOP), assign a bed, and set the admission date/time. Select the primary counselor/therapist.",
        tip: "The episode is the 'container' for all clinical documentation during this stay. Make sure the correct program and LOC are selected.",
      },
      {
        stepNumber: 7,
        title: "Send & Collect Intake Forms",
        detail: "Use Kipu's eSignature feature to send intake paperwork to the patient electronically (Patient Portal). Forms include: Consent to Treatment, Financial Agreement, HIPAA Notice, ROI forms, and Patient Rights.",
        tip: "Patients can sign from their phone via a text/email link. Follow up to ensure all required forms are completed before or at arrival.",
      },
      {
        stepNumber: 8,
        title: "Notify of Admission (NOA)",
        detail: "Call the insurance company to notify them of the admission within the required timeframe (usually 24-48 hours). Request the initial authorization and document the auth number.",
        tip: "Ask for the auth number, number of days approved, review date, and the name of the rep you spoke to. Document all of this in Kipu.",
      },
      {
        stepNumber: 9,
        title: "Patient Arrives — ID & Financial Verification",
        detail: "When the patient arrives, verify their photo ID, collect insurance cards, and process any financial agreements. Confirm all e-signatures are complete.",
        tip: "Take a photo of the ID and insurance cards and attach them to the patient record in Kipu Documents.",
      },
      {
        stepNumber: 10,
        title: "Nursing Intake Assessment",
        detail: "Nursing staff will complete the medical intake assessment, vital signs, CIWA/COWS scoring, medication reconciliation, and physical assessment.",
        tip: "As the intake coordinator, ensure the patient is in Kipu and has a room assigned so nursing can access and complete their documentation.",
      },
    ],
  },
  {
    id: "s2",
    title: "Insurance Verification (VOB)",
    description: "Step-by-step guide to verifying patient insurance benefits",
    icon: "shield",
    category: "Insurance",
    steps: [
      {
        stepNumber: 1,
        title: "Gather Insurance Information",
        detail: "Collect the patient's insurance card details: Member ID, Group Number, plan name, subscriber name, and the provider services phone number on the back of the card.",
        tip: "If calling on behalf of a patient, be ready to confirm their name, DOB, and your facility's NPI number.",
      },
      {
        stepNumber: 2,
        title: "Call Provider Services or Use Online Portal",
        detail: "Call the number on the back of the card for 'Provider Services' or 'Behavioral Health.' Many large insurers (Aetna, BCBS, Cigna, UHC) have online portals for real-time benefits verification.",
        tip: "Keep a list of common payer portals at your desk. Online verification is often faster and gives you a printable summary.",
      },
      {
        stepNumber: 3,
        title: "Verify Behavioral Health Benefits",
        detail: "Ask specifically about behavioral health/substance use treatment benefits. Confirm: deductible, co-insurance, out-of-pocket max, whether prior auth is required, and in vs. out of network status.",
      },
      {
        stepNumber: 4,
        title: "Document the VOB in Kipu",
        detail: "In Kipu, go to the patient record > Insurance tab. Enter all benefits information including deductible met/unmet, co-pay, and auth requirements.",
        tip: "Include the rep's name and reference number when documenting phone-verified benefits.",
      },
      {
        stepNumber: 5,
        title: "Determine Financial Responsibility",
        detail: "Calculate the patient's estimated financial responsibility based on deductible, co-insurance, and out-of-pocket maximum. Present this to the patient prior to admission.",
        tip: "If the patient has secondary insurance or self-pay portions, note this clearly in Kipu so billing is aware.",
      },
    ],
  },
  {
    id: "s3",
    title: "Prior Authorization (PA)",
    description: "How to obtain prior authorization from insurance",
    icon: "file-text",
    category: "Insurance",
    steps: [
      {
        stepNumber: 1,
        title: "Determine if PA is Required",
        detail: "During VOB, confirm if the patient's insurance requires prior authorization for the level of care. Most insurers require PA for Detox and Residential levels of care.",
      },
      {
        stepNumber: 2,
        title: "Gather Clinical Information",
        detail: "Work with your clinical team to gather the information insurers need: clinical assessments, diagnosis codes (ICD-10), ASAM level of care justification, medical necessity documentation.",
        tip: "Common diagnosis codes: F10.xx (Alcohol), F11.xx (Opioid), F14.xx (Cocaine), F12.xx (Cannabis) — the last two digits indicate severity.",
      },
      {
        stepNumber: 3,
        title: "Submit the PA Request",
        detail: "Call the insurance company's behavioral health PA line or submit via their online portal. Provide facility NPI, patient member ID, requested level of care, CPT codes, and clinical justification.",
      },
      {
        stepNumber: 4,
        title: "Document Authorization Details",
        detail: "Once approved, document in Kipu: authorization number, approved dates, number of days/sessions approved, and the review/expiration date.",
        tip: "Set a calendar reminder before the auth expires so you can submit a concurrent review before the patient loses coverage.",
      },
      {
        stepNumber: 5,
        title: "Communicate with UR Team",
        detail: "Notify your Utilization Review team of the authorization so they can manage continued stay reviews and ensure no gaps in coverage.",
      },
    ],
  },
  {
    id: "s4",
    title: "Kipu Census Overview",
    description: "How to read and manage the Kipu census",
    icon: "grid",
    category: "Navigation",
    steps: [
      {
        stepNumber: 1,
        title: "Access the Census",
        detail: "From the main Kipu dashboard, click on 'Census' in the top navigation or left sidebar. You'll see all active patients organized by program and unit.",
      },
      {
        stepNumber: 2,
        title: "Read the Bed Board",
        detail: "The bed board shows each room/bed with occupancy status. Green typically = occupied, grey/empty = available. Patient name, admission date, and program are displayed.",
        tip: "Different facilities configure the bed board differently. Ask your supervisor how your specific facility's bed board is set up.",
      },
      {
        stepNumber: 3,
        title: "Find a Patient Record",
        detail: "Click on a patient's name from the census to open their full chart. You'll see their episode details, pending forms, clinical documentation, and insurance information.",
      },
      {
        stepNumber: 4,
        title: "Add/Move Patients",
        detail: "To change a patient's bed or room, use the bed management feature. Never move a patient in Kipu without coordinating with nursing and residential staff first.",
      },
      {
        stepNumber: 5,
        title: "Filter by Program",
        detail: "Use the filter/dropdown options at the top of the census to view patients in specific programs (Detox only, RTC only, etc.). This helps you manage different levels of care separately.",
      },
    ],
  },
  {
    id: "s5",
    title: "Patient Discharge Process",
    description: "Steps for discharging a patient from Kipu",
    icon: "log-out",
    category: "Discharge",
    steps: [
      {
        stepNumber: 1,
        title: "Confirm Discharge Plan",
        detail: "Work with the clinical team to confirm the discharge date, discharge disposition (home, step-down program, sober living, etc.), and aftercare plan.",
        tip: "The discharge plan should be documented in the patient's treatment plan and updated as needed throughout their stay.",
      },
      {
        stepNumber: 2,
        title: "Notify Insurance",
        detail: "Call the insurance company to notify them of the discharge date and provide the discharge diagnosis and disposition. This closes out the authorization period.",
      },
      {
        stepNumber: 3,
        title: "Ensure Documentation is Complete",
        detail: "Verify that all required clinical documentation is completed and signed: discharge summary, treatment plan update, aftercare plan, and all nursing notes.",
        tip: "Incomplete documentation can cause claim denials. Create a discharge documentation checklist to ensure nothing is missed.",
      },
      {
        stepNumber: 4,
        title: "Process Discharge in Kipu",
        detail: "In the patient's episode, change the status to 'Discharged.' Enter the discharge date, time, discharge type (planned, AMA, etc.), and discharge disposition.",
      },
      {
        stepNumber: 5,
        title: "Print/Provide Discharge Paperwork",
        detail: "Provide the patient with their aftercare plan, any prescriptions, resource list, next appointment information, and a copy of relevant discharge documents.",
      },
      {
        stepNumber: 6,
        title: "Archive the Record",
        detail: "Once all documentation is complete and the episode is closed, the record is archived in Kipu. Ensure all forms are signed before closing the episode.",
      },
    ],
  },
];

export const CHECKLISTS: Checklist[] = [
  {
    id: "c1",
    title: "New Admission Checklist",
    description: "Everything needed to admit a new patient",
    icon: "clipboard",
    items: [
      { id: "c1-1", label: "Inquiry/referral logged in Kipu", required: true },
      { id: "c1-2", label: "Insurance benefits verified (VOB)", required: true },
      { id: "c1-3", label: "Clinical pre-screen completed", required: true },
      { id: "c1-4", label: "Bed availability confirmed", required: true },
      { id: "c1-5", label: "Patient profile created in Kipu", required: true },
      { id: "c1-6", label: "Episode / admission created", required: true },
      { id: "c1-7", label: "Consent to treatment signed", required: true },
      { id: "c1-8", label: "HIPAA notice signed", required: true },
      { id: "c1-9", label: "Financial agreement signed", required: true },
      { id: "c1-10", label: "ROI forms completed", required: false },
      { id: "c1-11", label: "Prior authorization obtained (if required)", required: true },
      { id: "c1-12", label: "NOA submitted to insurance (within 24-48 hrs)", required: true },
      { id: "c1-13", label: "Photo ID collected and scanned", required: true },
      { id: "c1-14", label: "Insurance cards collected and scanned", required: true },
      { id: "c1-15", label: "Emergency contact documented", required: true },
      { id: "c1-16", label: "Nursing intake assessment initiated", required: true },
      { id: "c1-17", label: "Medication list / reconciliation started", required: false },
      { id: "c1-18", label: "Counselor / therapist assigned", required: true },
    ],
  },
  {
    id: "c2",
    title: "VOB Documentation Checklist",
    description: "Information to collect during benefits verification",
    icon: "shield",
    items: [
      { id: "c2-1", label: "Member ID number", required: true },
      { id: "c2-2", label: "Group number", required: true },
      { id: "c2-3", label: "Subscriber name and relationship to patient", required: true },
      { id: "c2-4", label: "Plan / policy name", required: true },
      { id: "c2-5", label: "Payer phone for provider services", required: true },
      { id: "c2-6", label: "In-network vs. out-of-network status confirmed", required: true },
      { id: "c2-7", label: "Individual deductible (met/unmet amount)", required: true },
      { id: "c2-8", label: "Family deductible (if applicable)", required: false },
      { id: "c2-9", label: "Co-insurance percentage", required: true },
      { id: "c2-10", label: "Out-of-pocket maximum", required: true },
      { id: "c2-11", label: "Co-pay (if applicable)", required: false },
      { id: "c2-12", label: "Prior authorization required? Y/N", required: true },
      { id: "c2-13", label: "Level of care covered (Detox, RTC, PHP, IOP)", required: true },
      { id: "c2-14", label: "Mental health parity confirmed", required: false },
      { id: "c2-15", label: "Reference number and rep name documented", required: true },
    ],
  },
  {
    id: "c3",
    title: "Discharge Checklist",
    description: "Tasks to complete when discharging a patient",
    icon: "log-out",
    items: [
      { id: "c3-1", label: "Discharge date confirmed with clinical team", required: true },
      { id: "c3-2", label: "Insurance notified of discharge", required: true },
      { id: "c3-3", label: "Discharge summary completed and signed", required: true },
      { id: "c3-4", label: "Aftercare plan documented and signed", required: true },
      { id: "c3-5", label: "Step-down referral made (if applicable)", required: false },
      { id: "c3-6", label: "Prescriptions provided", required: false },
      { id: "c3-7", label: "Follow-up appointments scheduled", required: true },
      { id: "c3-8", label: "Patient belongings returned", required: true },
      { id: "c3-9", label: "Discharge paperwork given to patient", required: true },
      { id: "c3-10", label: "Episode closed in Kipu", required: true },
      { id: "c3-11", label: "All clinical documentation complete and signed", required: true },
      { id: "c3-12", label: "Billing notified of discharge", required: true },
    ],
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "q1",
    question: "What does VOB stand for in the admissions process?",
    options: [
      "Verification of Benefits",
      "Volume of Billing",
      "Validity of Behavior",
      "Verification of Background",
    ],
    correctIndex: 0,
    explanation: "VOB stands for Verification of Benefits. This is the process of confirming a patient's insurance coverage, including deductibles, co-insurance, and what the insurer will cover for treatment.",
  },
  {
    id: "q2",
    question: "Which federal law provides extra confidentiality protections specifically for substance use disorder records?",
    options: [
      "HIPAA",
      "42 CFR Part 2",
      "EMTALA",
      "ADA",
    ],
    correctIndex: 1,
    explanation: "42 CFR Part 2 provides stricter confidentiality protections for substance use disorder (SUD) records than standard HIPAA. It requires specific consent before sharing records and has special rules about re-disclosure.",
  },
  {
    id: "q3",
    question: "What is the typical timeframe for submitting a Notice of Admission (NOA) to insurance?",
    options: [
      "Within 1 week",
      "Within 30 days",
      "Within 24-48 hours",
      "At discharge",
    ],
    correctIndex: 2,
    explanation: "Most insurance companies require a Notice of Admission (NOA) within 24-48 hours of the patient being admitted. Failing to notify timely can result in claim denials or reduced benefits.",
  },
  {
    id: "q4",
    question: "ASAM criteria is used to determine:",
    options: [
      "The patient's insurance eligibility",
      "The appropriate level of care for substance use disorders",
      "Nursing staffing ratios",
      "Patient satisfaction scores",
    ],
    correctIndex: 1,
    explanation: "ASAM (American Society of Addiction Medicine) criteria is a standardized framework used to determine the appropriate level of care for patients with substance use disorders, from medically managed intensive inpatient (Level 4) to early intervention (Level 0.5).",
  },
  {
    id: "q5",
    question: "What does IOP stand for?",
    options: [
      "Inpatient Only Program",
      "Intensive Outpatient Program",
      "Initial Observation Period",
      "Insurance Outreach Protocol",
    ],
    correctIndex: 1,
    explanation: "IOP stands for Intensive Outpatient Program. It typically involves treatment 3-4 hours per day, 3-5 days per week, and allows patients to live at home while receiving structured treatment.",
  },
  {
    id: "q6",
    question: "Which tool is used to assess the severity of ALCOHOL withdrawal symptoms?",
    options: [
      "COWS",
      "CIWA",
      "ASAM",
      "GAD-7",
    ],
    correctIndex: 1,
    explanation: "CIWA (Clinical Institute Withdrawal Assessment) is used to assess alcohol withdrawal severity. COWS (Clinical Opiate Withdrawal Scale) is used for opioid withdrawal. These are different tools for different substances.",
  },
  {
    id: "q7",
    question: "An ROI form is signed to:",
    options: [
      "Authorize insurance billing",
      "Confirm the patient understands their rights",
      "Allow the facility to share medical information with specified parties",
      "Verify the patient's identity",
    ],
    correctIndex: 2,
    explanation: "ROI stands for Release of Information. It is a HIPAA-compliant consent form that authorizes the facility to share a patient's protected health information (PHI) with specific third parties (family, other providers, etc.).",
  },
  {
    id: "q8",
    question: "What level of care is PHP?",
    options: [
      "24-hour residential living",
      "Medically managed detox",
      "Treatment 5-6 hours/day without overnight stays",
      "Weekly outpatient check-ins",
    ],
    correctIndex: 2,
    explanation: "PHP (Partial Hospitalization Program) involves highly structured treatment typically 5-6 hours per day, 5-7 days per week, without requiring the patient to stay overnight. It's often a step-down from residential or a step-up from IOP.",
  },
  {
    id: "q9",
    question: "What does 'co-occurring disorder' mean?",
    options: [
      "Two patients sharing the same room",
      "Having both a substance use disorder and a mental health disorder",
      "A disorder that occurs during treatment",
      "A family history of addiction",
    ],
    correctIndex: 1,
    explanation: "A co-occurring disorder (also called dual diagnosis) means a patient has both a substance use disorder AND a mental health disorder at the same time, such as alcohol use disorder and major depression.",
  },
  {
    id: "q10",
    question: "Prior Authorization (PA) is most commonly required for which levels of care?",
    options: [
      "IOP and outpatient",
      "Detox and residential treatment",
      "Only emergency services",
      "Follow-up appointments",
    ],
    correctIndex: 1,
    explanation: "Prior Authorization is most commonly required for higher and more expensive levels of care like Detox and Residential Treatment (RTC). Lower levels like IOP may sometimes not require PA, but always verify with each specific insurance plan.",
  },
  {
    id: "q11",
    question: "In the Kipu census, what is the primary purpose of viewing the bed board?",
    options: [
      "Reviewing clinical notes",
      "Checking insurance authorizations",
      "Seeing current bed availability by unit/room",
      "Scheduling group therapy",
    ],
    correctIndex: 2,
    explanation: "The Kipu bed board gives you a visual overview of all beds/rooms in the facility, showing which are occupied and which are available. It's essential for confirming bed availability before admitting a new patient.",
  },
  {
    id: "q12",
    question: "MAT stands for:",
    options: [
      "Medical Assessment Tool",
      "Medication-Assisted Treatment",
      "Mandatory Admission Testing",
      "Mental Assessment Test",
    ],
    correctIndex: 1,
    explanation: "MAT stands for Medication-Assisted Treatment. It involves using FDA-approved medications like Suboxone (buprenorphine/naloxone), Vivitrol (naltrexone), or Methadone combined with counseling to treat substance use disorders.",
  },
];
