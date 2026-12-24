/**
 * Single source of truth for Vamsi Kondamudi's Data Analyst portfolio.
 * Edit the placeholder URLs / screenshot paths below when your live links and assets are ready.
 * Strictly contains only verified personal, educational, project, internship, and certification facts.
 */

export const PROFILE = {
  name: 'Vamsi Kondamudi',
  initials: 'VK',
  role: 'Aspiring Data Analyst',
  eyebrow: 'Entry-Level Data Analyst',
  location: 'Vijayawada, Andhra Pradesh',
  email: 'vamsikondamudi7@gmail.com',
  phone: '8247341694',
  phoneHref: '+918247341694',
  linkedinUrl: 'https://linkedin.com/in/vamsi-kondamudi-60a870266',
  linkedinDisplay: 'linkedin.com/in/vamsi-kondamudi-60a870266',
  resumePath: '/Vamsi_Kondamudi_Resume.pdf',
  resumeFileName: 'Vamsi_Kondamudi_Data_Analyst_Resume.pdf',
  heroSummary:
    'B.Tech Data Science student focused on cleaning, exploring, and visualizing data to turn raw datasets into clear, practical insights using Python, SQL, Tableau, and Excel.',
  aboutParagraphs: [
    'I am Vamsi Kondamudi, a B.Tech Data Science student at Vikas College of Engineering and Technology (2022–2026) based in Vijayawada, Andhra Pradesh, pursuing an entry-level career as a Data Analyst.',
    'My work centers on the practical fundamentals of analytics: preparing and cleaning datasets, conducting exploratory data analysis (EDA) with Python, organizing insights in Excel and SQL, and building interactive dashboards in Tableau to support clear, data-driven decision-making.',
    'I enjoy breaking down unstructured questions into structured analytical steps and communicating findings through clean, easy-to-read visualizations and summary reports.'
  ],
  analyticalSteps: [
    { step: '01', label: 'Collect' },
    { step: '02', label: 'Clean' },
    { step: '03', label: 'Explore' },
    { step: '04', label: 'Visualize' },
  ],
  focusAreas: [
    {
      id: 'eda',
      title: 'Data Cleaning & EDA',
      description:
        'Preparing raw datasets through structured cleaning, transformation, and exploratory analysis to surface meaningful patterns and trends.',
    },
    {
      id: 'viz',
      title: 'Visual Storytelling & BI',
      description:
        'Designing interactive Tableau dashboards and Matplotlib charts that make sales, production, and workforce data clear to review.',
    },
    {
      id: 'problem',
      title: 'Structured Problem-Solving',
      description:
        'Approaching business questions methodically—combining Python, SQL, and Excel to organize evidence for data-driven decisions.',
    },
  ],
};

export const SKILL_CATEGORIES = [
  {
    id: 'programming',
    icon: 'terminal',
    title: 'Languages & Querying',
    description: 'Core languages used for data manipulation and structured querying.',
    skills: ['Python', 'SQL'],
  },
  {
    id: 'analysis',
    icon: 'sliders',
    title: 'Analysis & Data Prep',
    description: 'Libraries and methods for preparing, transforming, and exploring datasets.',
    skills: ['Pandas', 'NumPy', 'Data Cleaning', 'Exploratory Data Analysis (EDA)'],
  },
  {
    id: 'visualization',
    icon: 'barChart',
    title: 'Visualization & BI',
    description: 'Building clear charts and interactive dashboards to present findings.',
    skills: ['Tableau', 'Matplotlib', 'Data Visualization'],
  },
  {
    id: 'workflow',
    icon: 'table',
    title: 'Spreadsheets & Workspace',
    description: 'Everyday tools for spreadsheet review and documented analysis notebooks.',
    skills: ['Excel', 'Jupyter Notebook'],
  },
];

export const PROJECTS = [
  {
    id: 'toycraft-dashboard',
    index: '01',
    category: 'Tableau BI Dashboard',
    title: 'Toycraft Manufacturing Dashboard',
    previewType: 'Tableau Preview',
    previewIcon: 'layoutDashboard',
    // Replace `null` with a real image path (e.g. '/images/toycraft-dashboard.png') to display your screenshot.
    screenshotUrl: null,
    // Replace `null` with your live Tableau Public / project URL.
    liveUrl: 'https://github.com/kondamudi-vamsi/ToyCraft-Tales-tableau-vision-into-manufacturing-data-.git',
    // Replace `null` with your GitHub repository URL.
    githubUrl: 'https://github.com/kondamudi-vamsi/ToyCraft-Tales-tableau-vision-into-manufacturing-data-.git',
    placeholderHint: 'Add your real Tableau dashboard screenshot, Tableau Public link, or GitHub URL in portfolioData.js.',
    highlights: [
      'Created interactive Tableau dashboards.',
      'Visualized sales and production metrics.',
      'Used calculated fields, filters and parameters.',
      'Focused on business insights and data-driven decision-making.',
    ],
    technologies: ['Tableau', 'Calculated Fields', 'Filters & Parameters', 'Data Visualization'],
    overviewNote:
      'Designed as an interactive Tableau dashboard focused on reviewing sales and production metrics with dynamic filtering and parameter controls.',
  },
  {
    id: 'hr-attrition-analysis',
    index: '02',
    category: 'Python & EDA Project',
    title: 'HR Attrition Analysis',
    previewType: 'Notebook Preview',
    previewIcon: 'fileSpreadsheet',
    // Replace `null` with a real image path (e.g. '/images/hr-attrition-eda.png') to display your chart/notebook screenshot.
    screenshotUrl: null,
    // Replace `null` with your live notebook/report URL (e.g. nbviewer or Kaggle).
    liveUrl: 'https://github.com/kondamudi-vamsi',
    // Replace `null` with your GitHub repository URL.
    githubUrl: 'https://github.com/kondamudi-vamsi',
    placeholderHint: 'Add your real Matplotlib visualization, notebook summary screenshot, or GitHub repository URL in portfolioData.js.',
    highlights: [
      'Analyzed HR Attrition data using Python.',
      'Used Pandas, NumPy and Matplotlib.',
      'Performed data cleaning, transformation and EDA.',
      'Identified trends and presented insights through visualizations and summary reports.',
    ],
    technologies: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Data Cleaning', 'EDA'],
    overviewNote:
      'An exploratory data analysis workflow built in Python to clean and transform HR Attrition data, surface trends, and present visual summaries.',
  },
];

export const INTERNSHIPS = [
  {
    id: 'smartinternz-tableau',
    role: 'Data Analytics with Tableau',
    organization: 'SmartInternz (APSCHE)',
    badge: 'Analytics Track',
    summary: 'Focused on data analytics workflows and interactive visualization using Tableau.',
    secondary: false,
  },
  {
    id: 'apssdc-python',
    role: 'Data Analysis Using Python',
    organization: 'APSSDC / Edunet Foundation',
    badge: 'Analytics Track',
    summary: 'Focused on data analysis fundamentals and exploratory workflows using Python.',
    secondary: false,
  },
  {
    id: 'shnoor-swe',
    role: 'Software Engineer Intern',
    organization: 'SHNOOR International LLC',
    badge: 'Brief Experience',
    summary: 'Prior internship experience listed for completeness.',
    secondary: true,
  },
];

export const EDUCATION = {
  degree: 'B.Tech Data Science',
  institution: 'Vikas College of Engineering and Technology',
  period: '2022–2026',
  location: 'Vijayawada, Andhra Pradesh',
  cgpa: 7.5,
  cgpaScale: 10,
};

export const CERTIFICATIONS = [
  {
    id: 'cert-tableau',
    title: 'Data Analytics with Tableau',
    issuer: 'SmartInternz (APSCHE)',
    tag: 'BI & Visualization',
  },
  {
    id: 'cert-python',
    title: 'Data Analysis using Python, AI/ML',
    issuer: 'APSSDC / Edunet Foundation',
    tag: 'Python & Analysis',
  },
  {
    id: 'cert-ibm',
    title: 'Getting Started with Data',
    issuer: 'IBM',
    tag: 'Data Fundamentals',
  },
];

export const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Internships' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];
