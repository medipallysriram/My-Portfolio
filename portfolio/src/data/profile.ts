// ============================================
// DATA LAYER — Every value here is sourced directly
// from SRIRAM_CV_Updated.pdf. Nothing invented.
// ============================================

export const profile = {
  name: 'Sriram Medipally',
  initials: 'SM',
  title: 'Data Science Student & Developer',
  location: 'Hyderabad, India',
  email: 'medipallysriram06@gmail.com',
  phone: '+91 7569885946',
  github: 'https://github.com/medipallysriram',
  // LinkedIn URL not provided in CV — placeholder until supplied
  linkedin: '#',
  summary:
    'Motivated Data Science student with a strong interest in solving real-world problems using data-driven approaches and programming. Proficient in Python, Data Structures, and Machine Learning fundamentals, with practical experience in algorithmic problem solving and working with real datasets.',
};

export interface EducationEntry {
  period: string;
  degree: string;
  institution: string;
  metric: string; // CGPA or Percentage
}

export const education: EducationEntry[] = [
  {
    period: '2023 — 2027',
    degree: 'B.Tech in Computer Science (Data Science)',
    institution: 'CMR Technical Campus',
    metric: 'CGPA: 7.5 / 10',
  },
  {
    period: '2021 — 2023',
    degree: 'Class XII — Intermediate',
    institution: 'Sri Chaitanya Junior College',
    metric: 'Percentage: 75%',
  },
  {
    period: '2021',
    degree: 'Class X',
    institution: 'TS Model School',
    metric: 'Percentage: 100%',
  },
];

export interface SkillGroup {
  category: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: 'Programming Languages',
    items: ['Python', 'JavaScript'],
  },
  {
    category: 'Web Technologies & Databases',
    items: ['HTML', 'CSS', 'React JS', 'MySQL', 'MongoDB'],
  },
  {
    category: 'Frameworks & Libraries',
    items: ['Pandas', 'NumPy', 'React JS'],
  },
  {
    category: 'Developer Tools',
    items: ['Git', 'GitHub', 'Google Colab', 'VS Code', 'Eclipse'],
  },
  {
    category: 'Core Subjects',
    items: ['Data Structures', 'DBMS', 'Operating Systems', 'Computer Networks'],
  },
];

export interface Project {
  id: string;
  number: string;
  title: string;
  accomplished: string;
  scale: string;
  tools: string[];
}

export const projects: Project[] = [
  {
    id: 'financial-distress',
    number: '01',
    title: 'Hybrid Network Analysis & ML for Financial Distress Prediction',
    accomplished:
      'Built a hybrid model combining network analysis and machine learning to forecast corporate financial distress and systemic risk.',
    scale:
      'Designed to evaluate cross-industry financial indicators, modernizing legacy statistical risk frameworks.',
    tools: ['Python', 'SVM', 'ANN', 'Deep Learning', 'Ensemble Classifiers'],
  },
  {
    id: 'edu-stack',
    number: '02',
    title: 'Edu Stack (Web-Based Learning Platform)',
    accomplished:
      'Built a free, responsive web application providing structured courses and learning paths for students.',
    scale:
      'Designed a multi-page platform featuring bilingual modules, resource indexing, and an interactive doubt submission system.',
    tools: ['HTML', 'CSS', 'JavaScript', 'Responsive Web Design', 'VS Code'],
  },
  {
    id: 'krishs-handicraft',
    number: '03',
    title: "Krish's Handicraft Store (E-Commerce Website)",
    accomplished:
      'Built a responsive e-commerce website to showcase and promote handmade products through an attractive and user-friendly online platform.',
    scale:
      'Designed a multi-page website featuring product listings, category-based browsing, easy navigation, and a mobile-friendly interface to enhance the user experience.',
    tools: ['HTML', 'CSS', 'JavaScript', 'Responsive Web Design', 'VS Code'],
  },
];

export interface Certification {
  title: string;
}

export const certifications: Certification[] = [
  { title: 'ServiceNow Virtual Internship Program' },
  { title: 'Salesforce Certified Agentforce Specialist' },
  { title: 'Cisco Networking Academy Certifications in Networking & Cybersecurity' },
  { title: 'Infosys Springboard Certifications in Frontend Development and Generative AI' },
];

// Nav sections in scroll order
export const navItems = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];
