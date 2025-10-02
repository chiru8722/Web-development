// src/data.js

export const guidanceData = {
  // The 'start' node is where the journey begins.
  startNodeId: 'root',

  // All pieces of content are stored here, identified by a unique key.
  nodes: {
    // --- EXPANSION: ADDED 'AFTER GRADUATION' OPTION ---
    'root': {
      title: 'Welcome to the Career Guidance Portal!',
      content: [
        { type: 'paragraph', text: 'Please select your current educational stage to begin exploring your future career paths.' }
      ],
      options: [
        { text: 'After 10th Grade', nextId: 'after_10th' },
        { text: 'After 12th Grade / Intermediate', nextId: 'after_12th' },
        { text: 'After Graduation (Post-Grad Courses)', nextId: 'after_grad' },
      ]
    },

    // --- AFTER 10th SECTION ---
    'after_10th': {
      title: 'Career Paths After 10th Grade',
      content: [ { type: 'paragraph', text: 'You can choose between academic streams for higher education or skill-focused diploma courses.' }, ],
      options: [
        { text: '1. Higher Secondary Education (Science, Commerce, Arts)', nextId: 'higher_secondary' },
        { text: '2. Diploma Courses (Polytechnic, Paramedical, etc.)', nextId: 'diploma_courses' },
         { text: '↩ Start Over', nextId: 'root' }
      ]
    },
    
    'higher_secondary': {
      title: 'Higher Secondary Education (Academic Streams)',
      content: [ { type: 'paragraph', text: 'This is the most common path, preparing you for a Bachelor\'s degree.' }, ],
      options: [
        { text: 'Science Stream (PCM/PCB)', nextId: 'science_stream' },
        { text: 'Commerce Stream', nextId: 'commerce_stream' },
        { text: 'Arts / Humanities Stream', nextId: 'arts_stream' },
        { text: '« Go back', nextId: 'after_10th'}
      ]
    },
    
    // Science, Commerce, Arts paths remain largely the same but with skills added where applicable
    'science_stream': { /* ... existing content ... */ title: 'The Science Stream', content: [ { type: 'paragraph', text: 'A science background opens the door to a vast array of future-focused courses in technology, medicine, and research.' } ], options: [ { text: 'What courses can I do with PCM (Maths)?', nextId: 'science_pcm_courses' }, { text: 'What courses can I do with PCB (Biology)?', nextId: 'science_pcb_courses' }, { text: '« Go back to Streams', nextId: 'higher_secondary' }, ] },
    'science_pcm_courses': { /* ... existing content ... */ title: 'Future Courses for PCM Students', content: [ { type: 'heading', text: '1. Technology and Engineering (B.Tech / B.E.)' }, { type: 'paragraph', text: 'Computer Science & Engineering (CSE), Mechanical Engineering, Electrical Engineering, Civil Engineering, Aerospace Engineering.' }, { type: 'heading', text: '2. Pure Sciences and Research (B.Sc.)' }, { type: 'paragraph', text: 'B.Sc. in Physics, Chemistry, Mathematics, Data Science, or IT.' }, ], options: [ { text: '« Go back', nextId: 'science_stream' } ] },
    'science_pcb_courses': { /* ... existing content ... */ title: 'Future Courses for PCB (Medical) Students', content: [ { type: 'heading', text: '1. Medicine and Allied Health Sciences' }, { type: 'paragraph', text: 'MBBS (Doctor), BDS (Dental), B.Pharm (Pharmacy), B.Sc. Nursing, Bachelor of Physiotherapy (BPT).' }, { type: 'heading', text: '2. Life Sciences and Biotechnology (B.Sc.)' }, { type: 'paragraph', text: 'B.Sc. in Biotechnology, Genetics, Microbiology, Forensic Science, or Agriculture.' }, ], options: [ { text: '« Go back', nextId: 'science_stream' } ] },
    'commerce_stream': { /* ... existing content ... */ title: 'The Commerce Stream', content: [ { type: 'paragraph', text: 'The Commerce stream is the gateway to careers in finance, business, accounting, and management.' } ], options: [ { text: 'What courses can I do after 12th Commerce?', nextId: 'commerce_courses' }, { text: '« Go back to Streams', nextId: 'higher_secondary' }, ] },
    'commerce_courses': { /* ... existing content ... */ title: 'Future Courses for Commerce Students', content: [ { type: 'heading', text: '1. Professional Degrees' }, { type: 'paragraph', text: 'Chartered Accountancy (CA), Company Secretary (CS), and Cost and Management Accountant (CMA).' }, { type: 'heading', text: '2. Core Bachelor\'s Degrees' }, { type: 'paragraph', text: 'Bachelor of Commerce (B.Com), Bachelor of Business Administration (BBA), Bachelor of Management Studies (BMS).' }, ], options: [ { text: '« Go back', nextId: 'commerce_stream' } ] },
    'arts_stream': { /* ... existing content ... */ title: 'The Arts / Humanities Stream', content: [ { type: 'paragraph', text: 'The Arts/Humanities stream is incredibly diverse, offering careers in law, civil services, journalism, design, and more.' } ], options: [ { text: 'What courses can I do after 12th Arts?', nextId: 'arts_courses' }, { text: '« Go back to Streams', nextId: 'higher_secondary' }, ] },
    'arts_courses': { /* ... existing content ... */ title: 'Future Courses for Arts/Humanities Students', content: [ { type: 'heading', text: '1. Law and Governance' }, { type: 'paragraph', text: 'Bachelor of Arts + LLB (BA LLB) is a 5-year integrated law degree. This stream is also popular for Civil Services (IAS/IPS) preparation.' }, { type: 'heading', text: '2. Media and Communication' }, { type: 'paragraph', text: 'Bachelor in Journalism & Mass Communication (BJMC), Digital Media, Advertising, and Public Relations.' }, ], options: [ { text: '« Go back', nextId: 'arts_stream' } ] },

    // --- EXPANSION: FULLY DETAILED DIPLOMA SECTION ---
    'diploma_courses': {
        title: 'Diploma Courses After 10th',
        content: [{ type: 'paragraph', text: 'Diploma courses are skill-focused programs that can lead directly to a job or allow lateral entry into a degree.' }],
        options: [
            { text: 'Engineering Diploma (Polytechnic)', nextId: 'polytechnic_details' },
            { text: 'Paramedical Diploma', nextId: 'paramedical_details' },
            { text: 'Creative & Service Diplomas', nextId: 'creative_diploma_details' },
            { text: '« Go back', nextId: 'after_10th' }
        ]
    },
    'polytechnic_details': { /* ... existing content ... */ title: 'Polytechnic Engineering Diplomas', content: [{ type: 'paragraph', text: 'Choose a specialization to see job roles.' }], options: [ { text: 'Diploma in Computer Science', nextId: 'poly_cs_jobs' }, { text: 'Diploma in Mechanical Engineering', nextId: 'poly_mech_jobs' }, { text: '« Go back', nextId: 'diploma_courses' } ] },
    'paramedical_details': { /* ... existing content ... */ title: 'Paramedical Diplomas', content: [{ type: 'paragraph', text: 'These prepare you for support roles in healthcare.' }], options: [ { text: 'Diploma in Medical Lab Technology (DMLT)', nextId: 'dmlt_jobs' }, { text: '« Go back', nextId: 'diploma_courses' } ] },
    'creative_diploma_details': {
        title: 'Creative & Service Diplomas',
        content: [{ type: 'paragraph', text: 'These diplomas are for hands-on, creative, and service-oriented industries.' }],
        options: [
            { text: 'Diploma in Hotel Management', nextId: 'hotel_mgmt_jobs' },
            { text: 'Diploma in Fashion Design', nextId: 'fashion_jobs' },
            { text: '« Go back', nextId: 'diploma_courses' }
        ]
    },

    // --- AFTER 12th SECTION ---
    'after_12th': {
        title: 'Career Paths After 12th Grade',
        content: [{ type: 'paragraph', text: 'Select a course stream to see the specializations and career opportunities.' }],
        options: [
            { text: 'Engineering (B.Tech)', nextId: 'btech_details_12th' },
            { text: 'Commerce (B.Com / BBA)', nextId: 'bcom_details_12th' },
            { text: 'Medical & Health Sciences', nextId: 'medical_details_12th' },
            { text: 'Science (B.Sc)', nextId: 'science_details_12th' },
            { text: '↩ Start Over', nextId: 'root' }
        ]
    },
    
    // --- EXPANSION: B.Sc. DETAILS ---
    'science_details_12th': {
        title: 'B.Sc Specializations',
        content: [{ type: 'paragraph', text: 'Bachelor of Science is a versatile degree for research and technical roles.'}],
        options: [
            { text: 'B.Sc in Physics', nextId: 'bsc_physics_jobs'},
            { text: 'B.Sc in Data Science', nextId: 'bsc_datasci_jobs'},
            { text: '« Go back', nextId: 'after_12th' }
        ]
    },

    // --- EXPANSION: ADDING "AFTER GRADUATION" PATH ---
    'after_grad': {
        title: 'Paths After Graduation',
        content: [{ type: 'paragraph', text: 'Enhance your bachelor\'s degree with a post-graduate specialization to unlock senior roles and higher salary packages.' }],
        options: [
            { text: 'Master of Business Administration (MBA)', nextId: 'mba_details' },
            { text: 'Master of Technology (M.Tech)', nextId: 'mtech_details' },
            { text: '↩ Start Over', nextId: 'root' }
        ]
    },

    // --- ALL JOB NODES WITH "DEEPER" SKILLS DATA ---
    'poly_cs_jobs': { title: 'Jobs after Diploma in CS', content: [ { type: 'heading', text: 'IT Support Technician' }, { type: 'paragraph', text: 'Average Salary: ₹2 LPA - ₹4 LPA' }, { type: 'heading', text: 'Key Skills Required:'}, { type: 'paragraph', text: 'Hardware Troubleshooting, Networking Basics, Customer Support.'}], options: [ { text: '« Go back', nextId: 'polytechnic_details' } ] },
    'poly_mech_jobs': { title: 'Jobs after Diploma in Mechanical', content: [ { type: 'heading', text: 'Technician / Supervisor' }, { type: 'paragraph', text: 'Average Salary: ₹2.5 LPA - ₹4.5 LPA' }, { type: 'heading', text: 'Key Skills Required:'}, { type: 'paragraph', text: 'Machine Operation, AutoCAD, Quality Control.'}], options: [ { text: '« Go back', nextId: 'polytechnic_details' } ] },
    'dmlt_jobs': { title: 'Jobs after DMLT', content: [ { type: 'heading', text: 'Lab Technician' }, { type: 'paragraph', text: 'Average Salary: ₹2 LPA - ₹4.5 LPA' }, { type: 'heading', text: 'Key Skills Required:'}, { type: 'paragraph', text: 'Sample Collection, Medical Equipment Operation, Attention to Detail.'}], options: [ { text: '« Go back', nextId: 'paramedical_details' } ] },
    'hotel_mgmt_jobs': { title: 'Jobs after Diploma in Hotel Management', content: [ { type: 'heading', text: 'Front Office Associate / Chef Trainee' }, { type: 'paragraph', text: 'Average Salary: ₹2.5 LPA - ₹5 LPA' }, { type: 'heading', text: 'Key Skills Required:'}, { type: 'paragraph', text: 'Communication, Customer Service, Teamwork.'}], options: [ { text: '« Go back', nextId: 'creative_diploma_details' } ] },
    'fashion_jobs': { title: 'Jobs after Diploma in Fashion Design', content: [ { type: 'heading', text: 'Junior Designer / Merchandiser' }, { type: 'paragraph', text: 'Average Salary: ₹3 LPA - ₹6 LPA' }, { type: 'heading', text: 'Key Skills Required:'}, { type: 'paragraph', text: 'Sketching, Knowledge of Fabrics, Adobe Illustrator.'}], options: [ { text: '« Go back', nextId: 'creative_diploma_details' } ] },
    'btech_details_12th': { /* ... existing content ... */ title: 'B.Tech Specializations', content: [{ type: 'paragraph', text: 'Choose a specialization to see potential job roles.' }], options: [ { text: 'Computer Science & Engineering (CSE)', nextId: 'btech_cse_jobs' }, { text: 'Electronics & Communication (ECE)', nextId: 'btech_ece_jobs' }, { text: 'Mechanical Engineering', nextId: 'btech_mech_jobs' }, { text: '« Go back to Course Selection', nextId: 'after_12th' } ] },
    'btech_cse_jobs': { title: 'Jobs after B.Tech in CSE', content: [ { type: 'heading', text: 'Software Development Engineer (SDE)' }, { type: 'paragraph', text: 'Average Salary: ₹8 LPA - ₹20 LPA' }, { type: 'heading', text: 'Key Skills Required:'}, { type: 'paragraph', text: 'Data Structures & Algorithms, Python/Java, Databases (SQL).'} ], options: [ { text: '« Go back to Specializations', nextId: 'btech_details_12th' } ] },
    'btech_ece_jobs': { title: 'Jobs after B.Tech in ECE', content: [ { type: 'heading', text: 'Embedded Systems Engineer' }, { type: 'paragraph', text: 'Average Salary: ₹5 LPA - ₹12 LPA' }, { type: 'heading', text: 'Key Skills Required:'}, { type: 'paragraph', text: 'C/C++, Microcontrollers, Circuit Design.'}], options: [ { text: '« Go back to Specializations', nextId: 'btech_details_12th' } ] },
    'btech_mech_jobs': { title: 'Jobs after B.Tech in Mechanical', content: [ { type: 'heading', text: 'Design Engineer (CAD/CAM)' }, { type: 'paragraph', text: 'Average Salary: ₹4 LPA - ₹9 LPA' }, { type: 'heading', text: 'Key Skills Required:'}, { type: 'paragraph', text: 'SolidWorks/CATIA, Thermodynamics, Manufacturing Processes.'}], options: [ { text: '« Go back to Specializations', nextId: 'btech_details_12th' } ] },
    'bcom_details_12th': { /* ... existing content ... */ title: 'B.Com / BBA Specializations', content: [{ type: 'paragraph', text: 'Choose a field to see career paths.' }], options: [ { text: 'Accounting and Finance (B.Com)', nextId: 'bcom_accounting_jobs' }, { text: 'Business Administration (BBA)', nextId: 'bba_jobs' }, { text: '« Go back to Course Selection', nextId: 'after_12th' } ] },
    'bcom_accounting_jobs': { title: 'Jobs after B.Com (Accounting)', content: [ { type: 'heading', text: 'Financial Analyst' }, { type: 'paragraph', text: 'Average Salary: ₹5 LPA - ₹15 LPA' }, { type: 'heading', text: 'Key Skills Required:'}, { type: 'paragraph', text: 'MS Excel, Tally, Financial Modeling, GST.'}], options: [ { text: '« Go back to Specializations', nextId: 'bcom_details_12th' } ] },
    'bba_jobs': { title: 'Jobs after BBA', content: [ { type: 'heading', text: 'Marketing Manager' }, { type: 'paragraph', text: 'Average Salary: ₹6 LPA - ₹18 LPA' }, { type: 'heading', text: 'Key Skills Required:'}, { type: 'paragraph', text: 'Market Research, SEO/SEM, Communication.'}], options: [ { text: '« Go back to Specializations', nextId: 'bcom_details_12th' } ] },
    'medical_details_12th': { /* ... existing content ... */ title: 'Medical & Health Sciences', content: [{ type: 'paragraph', text: 'Choose a field to see the career path.' }], options: [ { text: 'MBBS (Doctor)', nextId: 'mbbs_career_path' }, { text: 'BDS (Dentist)', nextId: 'bds_career_path' }, { text: 'B.Pharm (Pharmacy)', nextId: 'bpharm_career_path' }, { text: '« Go back to Course Selection', nextId: 'after_12th' } ] },
    'mbbs_career_path': { title: 'Career Path after MBBS', content: [ { type: 'heading', text: 'General Physician / Doctor' }, { type: 'paragraph', text: 'After MBBS, work as a doctor or pursue specialization (MD/MS) for roles like Surgeon, Cardiologist, etc.'}, { type: 'paragraph', text: 'Starting Salary (Govt/Pvt): ₹8 LPA - ₹20 LPA+' }, { type: 'heading', text: 'Key Skills Required:'}, { type: 'paragraph', text: 'Medical Diagnosis, Patient Care, Empathy, Ethics.'}], options: [ { text: '« Go back to Medical Courses', nextId: 'medical_details_12th' } ] },
    'bds_career_path': { title: 'Career Path after BDS', content: [ { type: 'heading', text: 'Dentist' }, { type: 'paragraph', text: 'Work in private clinics, government hospitals, or start your own practice.'}, { type: 'paragraph', text: 'Starting Salary: ₹4 LPA - ₹10 LPA+' }, { type: 'heading', text: 'Key Skills Required:'}, { type: 'paragraph', text: 'Clinical Procedures, Patient Communication, Dexterity.'}], options: [ { text: '« Go back to Medical Courses', nextId: 'medical_details_12th' } ] },
    'bpharm_career_path': { title: 'Career Path after B.Pharm', content: [ { type: 'heading', text: 'Pharmacist' }, { type: 'paragraph', text: 'Work in pharmaceutical companies, hospitals, or retail pharmacies.'}, { type: 'paragraph', text: 'Starting Salary: ₹3 LPA - ₹7 LPA' }, { type: 'heading', text: 'Key Skills Required:'}, { type: 'paragraph', text: 'Pharmacology, Drug Regulations, Attention to Detail.'}], options: [ { text: '« Go back to Medical Courses', nextId: 'medical_details_12th' } ] },
    'bsc_physics_jobs': { title: 'Jobs after B.Sc Physics', content: [ { type: 'heading', text: 'Research Assistant / Lab Supervisor' }, { type: 'paragraph', text: 'Average Salary: ₹3 LPA - ₹7 LPA' }, { type: 'heading', text: 'Key Skills Required:'}, { type: 'paragraph', text: 'Analytical Skills, Lab Equipment Handling, Data Analysis.'}], options: [ { text: '« Go back to Specializations', nextId: 'science_details_12th' } ] },
    'bsc_datasci_jobs': { title: 'Jobs after B.Sc Data Science', content: [ { type: 'heading', text: 'Junior Data Analyst' }, { type: 'paragraph', text: 'Average Salary: ₹4 LPA - ₹8 LPA' }, { type: 'heading', text: 'Key Skills Required:'}, { type: 'paragraph', text: 'SQL, Python, Statistics, Data Visualization tools like Tableau.'}], options: [ { text: '« Go back to Specializations', nextId: 'science_details_12th' } ] },
    'mba_details': { title: 'MBA Specializations', content: [{ type: 'paragraph', text: 'An MBA from a good college can significantly boost your career and salary.' }], options: [ { text: 'MBA in Finance', nextId: 'mba_finance_jobs' }, { text: 'MBA in Marketing', nextId: 'mba_marketing_jobs' }, { text: '« Go back', nextId: 'after_grad' } ] },
    'mtech_details': { title: 'M.Tech Specializations', content: [{ type: 'paragraph', text: 'An M.Tech allows you to specialize in a core technical domain.' }], options: [ { text: 'M.Tech in AI & Machine Learning', nextId: 'mtech_ai_jobs' }, { text: '« Go back', nextId: 'after_grad' } ] },
    'mba_finance_jobs': { title: 'Jobs after MBA in Finance', content: [ { type: 'heading', text: 'Investment Banker / Financial Manager' }, { type: 'paragraph', text: 'Average Salary: ₹15 LPA - ₹40 LPA+' }, { type: 'heading', text: 'Key Skills Required:'}, { type: 'paragraph', text: 'Financial Modeling, Valuation, Capital Markets.'}], options: [ { text: '« Go back to Specializations', nextId: 'mba_details' } ] },
    'mba_marketing_jobs': { title: 'Jobs after MBA in Marketing', content: [ { type: 'heading', text: 'Brand Manager / Product Manager' }, { type: 'paragraph', text: 'Average Salary: ₹14 LPA - ₹35 LPA+' }, { type: 'heading', text: 'Key Skills Required:'}, { type: 'paragraph', text: 'Market Research, Digital Marketing Strategy, Brand Building.'}], options: [ { text: '« Go back to Specializations', nextId: 'mba_details' } ] },
    'mtech_ai_jobs': { title: 'Jobs after M.Tech in AI', content: [ { type: 'heading', text: 'Machine Learning Engineer / AI Scientist' }, { type: 'paragraph', text: 'Average Salary: ₹12 LPA - ₹30 LPA+' }, { type: 'heading', text: 'Key Skills Required:'}, { type: 'paragraph', text: 'Advanced Python, Deep Learning Frameworks (TensorFlow/PyTorch), NLP.'}], options: [ { text: '« Go back to Specializations', nextId: 'mtech_details' } ] }
  }
};