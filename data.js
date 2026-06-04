// -- Images (imported as URLs by Vite) ----------------------------------------
import logoImg                 from './yuva-logo.png'
import profileImg              from './yuvaprofile.jpeg'
import resumeDoc               from './Yuvanesh_S_Resume.pdf'
import certElewayteCourse      from './cert_elewayte_completion.jpg.jpeg'
import certElewayteInternship  from './cert_elewayte_internship.jpg.jpeg'
import certNoviFullStack       from './cert_novitech_fullstack.jpg.jpeg'
import certNoviUIUX            from './cert_novitech_uiux.jpg.jpeg'
import certTypewriting         from './cert_typewriting.jpg.jpeg'
import certDataAnalystPdf      from './data analyst certification.pdf'
import certDataAnalystImg      from './data analyst certificate-image.jpeg'

export { logoImg, profileImg, resumeDoc }

// -- Navigation ----------------------------------------------------------------
export const NAV_LINKS = ['About', 'Skills', 'Education', 'Certifications', 'Resume', 'Contact']

// -- Skills --------------------------------------------------------------------
export const SKILLS = {
  Languages:                ['JavaScript (ES6+)', 'Python', 'PHP', 'Java', 'HTML5', 'CSS3', 'SQL'],
  'Frameworks & Libraries': ['React.js', 'Next.js', 'Node.js', 'Tailwind CSS', 'Selenium WebDriver'],
  Databases:                ['MySQL', 'MongoDB', 'SQLite'],
  'Tools & Platforms':      ['Git', 'GitHub', 'VS Code', 'XAMPP', 'Postman', 'MS Office'],
  'Core Concepts':          [
    'REST API Integration', 'AI API Integration', 'MVC Architecture',
    'OOP', 'Responsive UI Design', 'Database Normalization',
    'Version Control', 'Agile Workflow',
  ],
}

// -- Education -----------------------------------------------------------------
export const EDUCATION = [
  {
    degree:   'B.Tech � Information Technology',
    school:   'Misrimal Navajee Munoth Jain Engineering College, Anna University',
    location: 'Chennai, TN',
    period:   'Expected: May�Jun 2027',
    grade:    'CGPA: 8.3 / 10',
  },
  {
    degree:   'HSC (Class XII)',
    school:   'Little Angels Matriculation HR Secondary School',
    location: 'Chennai, TN',
    period:   'Jun 2022 � Apr 2023',
    grade:    '79%',
  },
  {
    degree:   'SSLC (Class X)',
    school:   'Little Angels Matriculation HR Secondary School',
    location: 'Chennai, TN',
    period:   'Jun 2020 � Apr 2021',
    grade:    '',
  },
]

// -- Certifications ------------------------------------------------------------
export const CERTS = [
  {
    title:  'Web Development',
    issuer: 'Elewayte',
    role:   'Certificate of Completion � Aug�Sep 2025',
    year:   '2025',
    color:  '#a855f7',
    icon:   '🌐',
    img:    certElewayteCourse,
  },
  {
    title:  'Internship � Web Dev',
    issuer: 'Elewayte (MSME Certified)',
    role:   'Certificate of Internship � Aug�Sep 2025',
    year:   '2025',
    color:  '#10b981',
    icon:   '🛠️',
    img:    certElewayteInternship,
  },
  {
    title:  'Full Stack Development',
    issuer: 'NoviTech R&D Pvt. Ltd.',
    role:   '30 Days MasterClass � Dec 2025 � Jan 2026',
    year:   '2025',
    color:  '#0ea5e9',
    icon:   '⚙️',
    img:    certNoviFullStack,
  },
  {
    title:  'UI/UX Design',
    issuer: 'NoviTech R&D Pvt. Ltd.',
    role:   '30 Days MasterClass � Aug�Sep 2025',
    year:   '2025',
    color:  '#f59e0b',
    icon:   '🎨',
    img:    certNoviUIUX,
  },
  {
    title:  'TypeWriting English',
    issuer: 'Govt. of Tamil Nadu � Dept. of Technical Education',
    role:   'Junior Grade � Second Class � Feb 2022',
    year:   '2022',
    color:  '#ef4444',
    icon:   '⌨️',
    img:    certTypewriting,
  },
  {
    title:  'Data Analyst Certification',
    issuer: 'Data Analyst Program',
    role:   'Certificate of Completion',
    year:   '2026',
    color:  '#8b5cf6',
    icon:   '📊',
    img:    certDataAnalystImg,
    pdf:    certDataAnalystPdf,
    type:   'pdf',
  },
]

// -- Stats (hero) --------------------------------------------------------------
export const STATS = [
  { num: '2+', label: 'Years Exp' },
  { num: '2',  label: 'Projects'  },
  { num: '5',  label: 'Certifications' },
]
