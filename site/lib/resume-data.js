// Structured résumé data for Yadender XP (the on-screen CV and the About Me window).
// Email and LinkedIn are NOT stored here: apps read them from ctx.site settings
// (contactEmail, linkedin) so the admin panel stays the single source for contact details.

export const resume = {
  name: 'Yadender Singh',
  nickname: 'Yadender',
  tagline: 'Software Engineer | Java, Python, SQL & Linux',
  location: 'Rajasthan, India',

  summary:
    'Software Engineer (B.E. Computer Science, 2025) proficient in Java, Python, SQL, and Linux environments with ' +
    'practical experience in application development, database design, automated workflows, and cloud/DevOps solution ' +
    'scoping. Skilled in code review, debugging, master data management, and building scalable, maintainable software ' +
    'components aligned with agile lifecycle management and operational reliability standards.',

  stats: [
    { n: '2025', l: 'B.E. Computer Science Graduate' },
    { n: '300+', l: 'Master Data Records Managed' },
    { n: '90%', l: 'NLP Resolution Accuracy' },
    { n: 'Top 10', l: 'Tech-O-Pedia 2023 Finalist' },
  ],

  experience: [
    {
      title: 'Business Development Manager & Executive - Technical Solutions',
      org: 'Medro Hi-Tech',
      location: 'India',
      dates: '2025 – Present',
      bullets: [
        'Collaborated with engineering teams to evaluate new technologies and scope scalable cloud migration, DevOps pipeline, and AI infrastructure deliverables aligned with client TCO targets.',
        'Automated operational reporting and data workflows using Microsoft Power Platform (Power BI, Power Apps, Power Automate) and advanced Excel analytics.',
        'Translated complex stakeholder and operational requirements into structured technical specifications, balancing delivery velocity, system robustness, and incident/change management expectations.',
      ],
    },
  ],

  ventures: [],

  projects: [
    {
      title: 'University Management System & Master Data Portal',
      org: 'Academic Project',
      location: 'Chandigarh, India',
      dates: 'Aug 2022',
      bullets: [
        'Built an RBAC portal managing 300+ master data records with zero unauthorized access issues.',
        'Engineered normalized SQL schemas and JDBC layers for data integrity, validation, and reliable CRUD transactions.',
        'Led a 3-member team through agile sprints, code reviews, debugging, and GitHub version control.',
        'Stack: Java, Swing, SQL, JDBC, Git/GitHub.',
      ],
    },
    {
      title: 'Automated NLP Query Resolution Engine (ChatBot)',
      org: 'Academic Project',
      location: 'Chandigarh, India',
      dates: 'Feb 2023',
      bullets: [
        'Developed an NLP query-parsing engine achieving 90% resolution accuracy on structured FAQ datasets.',
        'Executed functional testing, text preprocessing, and debugging to reduce misclassified intents.',
        'Built a lightweight Tkinter interface for real-time query handling.',
        'Stack: Python, NLTK, Tkinter.',
      ],
    },
    {
      title: 'Content-Based Recommendation Service',
      org: 'Academic Project / Publication',
      location: 'Chandigarh, India',
      dates: 'Dec 2024',
      bullets: [
        'Built a recommendation pipeline using Pandas and cosine similarity scoring for real-time ranking outputs.',
        'Deployed an interactive Streamlit web app to test metadata inputs and validate recommendation quality.',
        'Published peer-reviewed research in IJSRET, Vol. 9, Issue 3 (May–June 2023).',
        'Stack: Python, Pandas, Machine Learning, Streamlit.',
      ],
    },
  ],

  earlier: [
    'Linux Command Line – Coursera (System navigation, shell scripting, operational diagnostics)',
    'Python for Data Science – XIE (Data pipelines, metadata analysis, automation)',
    'MongoDB Basics (NoSQL document modeling, data querying)',
    'C++ & SQL Fundamentals (Core algorithms, relational database querying)',
    'Top 10 Finalist (out of 60+ teams): Tech-O-Pedia 2023 Innovation Showcase (May 2023)',
    'Technical Event Coordination: Managed logistics and live issue resolution for 100+ participants at CU TechFest 2023',
  ],

  education: [
    {
      title: 'Bachelor of Engineering in Computer Science and Engineering',
      org: 'Chandigarh University',
      location: 'Chandigarh, India',
      dates: 'Aug 2021 – Jun 2025',
      note: 'Relevant Coursework: DBMS, DSA, Software Engineering, OOP, Data Analytics, Statistics & Optimization.',
    },
  ],

  skills: [
    { label: 'Languages', items: ['Java', 'Python', 'SQL', 'C++', 'JavaScript'] },
    { label: 'Data & Databases', items: ['SQL', 'JDBC', 'MongoDB', 'Pandas', 'Master Data Management'] },
    { label: 'Core Engineering', items: ['RBAC', 'Automated Workflows', 'Code Review', 'Debugging', 'Testing', 'Distributed Systems'] },
    { label: 'Tools & Platforms', items: ['Git', 'GitHub', 'Linux CLI', 'VS Code', 'IntelliJ', 'Power Platform', 'Streamlit'] },
  ],
  tools: ['Git', 'GitHub', 'Linux CLI', 'VS Code', 'IntelliJ', 'Power Platform', 'Streamlit', 'Power BI', 'Power Apps', 'Power Automate'],
  languages: ['Java', 'Python', 'SQL', 'C++', 'JavaScript'],
  interests: [],

  highlights: [
    { key: 'RBAC', title: 'Master Data Portal', text: 'Managed 300+ master data records with RBAC and zero unauthorized access issues.' },
    { key: 'NLP', title: '90% Accuracy', text: 'Built an NLP query-parsing engine with Tkinter interface and structured FAQ processing.' },
    { key: 'ML', title: 'Published Research', text: 'Published peer-reviewed recommendation service architecture in IJSRET (Vol. 9, Issue 3).' },
    { key: 'Leadership', title: 'Top 10 Finalist', text: 'Top 10 out of 60+ teams at Tech-O-Pedia 2023 and coordinated 100+ participant tech events.' },
  ],

  chips: ['Java', 'Python', 'SQL', 'C++', 'JavaScript', 'MongoDB', 'Linux', 'Git', 'Power Platform', 'Streamlit', 'RBAC', 'NLP', 'Agile'],
};

export default resume;
