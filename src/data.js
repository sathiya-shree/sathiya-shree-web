export const PAGES = ['Home','About','Skills','Projects','Experience','Certifications','Interests','Contact'];

export const SKILLS = [
  { name: 'Python',        pct: 88, group: 'Technical'   },
  { name: 'React.js',      pct: 82, group: 'Technical'   },
  { name: 'JavaScript',    pct: 80, group: 'Technical'   },
  { name: 'MySQL',         pct: 85, group: 'Technical'   },
  { name: 'HTML / CSS',    pct: 92, group: 'Technical'   },
  { name: 'Git',           pct: 78, group: 'Technical'   },
  { name: 'VS Code',       pct: 95, group: 'Tools'       },
  { name: 'GitHub',        pct: 80, group: 'Tools'       },
  { name: 'Figma',         pct: 72, group: 'Tools'       },
  { name: 'Postman',       pct: 70, group: 'Tools'       },
  { name: 'Problem Solving', pct: 90, group: 'Soft Skills' },
  { name: 'Communication',   pct: 88, group: 'Soft Skills' },
  { name: 'Team Work',       pct: 85, group: 'Soft Skills' },
];

export const PROJECTS = [
  {
    num:'01', title:'Student Management System',
    desc:'Full-stack CRUD application for managing student records with intuitive data entry, search, and reporting workflows.',
    tags:['Python','MySQL','HTML/CSS'], color:'#c9903a',
    github: 'https://github.com/sathiya-shree/student-management-system', // ← replace with your real repo URL
  },
  {
    num:'02', title:'Interactive Web Dashboard',
    desc:'Real-time data visualisation platform with dynamic charts, live data feeds, and fully responsive layout across all devices.',
    tags:['React.js','JavaScript','CSS'], color:'#36b89a',
    github: 'https://github.com/sathiya-shree/web-dashboard', // ← replace with your real repo URL
  },
  {
    num:'03', title:'Data Analytics Application',
    desc:'Python-powered analytics engine that processes complex datasets and auto-generates structured insight reports.',
    tags:['Python','MySQL','Pandas'], color:'#c9903a',
    github: 'https://github.com/sathiya-shree/data-analytics-app', // ← replace with your real repo URL
  },
  {
    num:'04', title:'Portfolio Website',
    desc:'This very portfolio — multi-page React app with slide transitions, tilt cards, glitch effects and magnetic buttons.',
    tags:['React.js','CSS','JS'], color:'#36b89a',
    github: 'https://github.com/sathiya-shree/portfolio', // ← replace with your real repo URL
  },
];

export const CERTS = [
  {
    num:'01', name:'AWS Certified Solutions Architect', issuer:'Amazon Web Services', year:'2024',
    image: '/certs/aws.png',         // ← put your badge image in public/certs/aws.png
    link:  'https://www.credly.com', // ← replace with your real Credly/verify link
  },
  {
    num:'02', name:'Professional Scrum Master I', issuer:'Scrum.org', year:'2023',
    image: '/certs/psm.png',         // ← public/certs/psm.png
    link:  'https://www.credly.com',
  },
  {
    num:'03', name:'Google UX Design Certificate', issuer:'Google / Coursera', year:'2023',
    image: '/certs/google-ux.png',   // ← public/certs/google-ux.png
    link:  'https://www.coursera.org',
  },
  {
    num:'04', name:'Meta Front-End Developer', issuer:'Meta / Coursera', year:'2022',
    image: '/certs/meta.png',        // ← public/certs/meta.png
    link:  'https://www.coursera.org',
  },
  {
    num:'05', name:'MongoDB Associate Developer', issuer:'MongoDB University', year:'2022',
    image: '/certs/mongodb.png',     // ← public/certs/mongodb.png
    link:  'https://www.mongodb.com/university',
  },
];

export const TIMELINE = [
  { year:'2024', type:'work',   title:'Web Development Intern', org:'Internet Society Chennai Chapter', desc:'Jan – Mar 2024 · Developed and maintained web interfaces, implemented responsive designs, and contributed to agile sprint cycles.' },
  { year:'2025', type:'paper',  title:'Conference Research Paper', org:'INTI International University, Malaysia', desc:'Presented Explainable AI in Healthcare at an international conference — improving transparency in clinical AI systems.' },
  { year:'2024', type:'study',  title:'M.Sc Information Technology', org:'Currently Pursuing', desc:'Deepening expertise in full-stack development, algorithms, and software engineering principles.' },
  { year:'2022', type:'cert',   title:'First Certification Milestone', org:'Meta + MongoDB', desc:'Earned Meta Front-End Developer and MongoDB Associate Developer certifications.' },
];

export const INTERESTS = [
  { icon:'⌥', label:'Exploring New Technologies' },
  { icon:'⚙', label:'Building Web Applications'  },
  { icon:'◎', label:'AI Tools Exploration'        },
  { icon:'⟨⟩',label:'Problem Solving'             },
  { icon:'✦', label:'UI Design'                   },
  { icon:'✎', label:'Creative Writing'            },
  { icon:'✧', label:'Poetry Writing'              },
  { icon:'◎', label:'Reading & Book Reviews'      },
  { icon:'◻', label:'Social Media Content'        },
];

export const MARQUEE = [
  'Python','React.js','Full-Stack','MySQL','UI Design',
  'JavaScript','XAI Research','Open to Work','Coimbatore',
  'Python','React.js','Full-Stack','MySQL','UI Design',
  'JavaScript','XAI Research','Open to Work','Coimbatore',
];

export const STATS = [
  { num: 5,   suffix: '+', label: 'Certifications'  },
  { num: 4,   suffix: '+', label: 'Projects Built'  },
  { num: 1,   suffix: '',  label: 'Research Paper'  },
  { num: 3,   suffix: '+', label: 'Tech Stacks'     },
];
