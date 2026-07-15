import { Project, SkillCategory, EducationItem, CertificationItem } from './types';

export const PERSONAL_INFO = {
  name: "Pijush Das",
  role: "Data Analyst & Full-Stack Developer",
  location: "Kolkata, West Bengal",
  phone: "6289339535",
  email: "officialpijush009das@gmail.com",
  linkedin: "linkedin.com/in/pijush-das",
  github: "github.com/pijush101",
  portfolioUrl: "https://github.com/pijush101",
};

export const PROJECTS: Project[] = [
  {
    id: "emotion-detection",
    title: "Deep Learning & Acoustic Features for Emotion Detection",
    subtitle: "Acoustic AI & Convolutional Neural Networks",
    technologies: ["Python", "TensorFlow", "Librosa", "CNN", "MFCC"],
    description: [
      "Designed and developed a custom Fractal Convolutional Neural Network (CNN) using MFCC and Mel Spectrogram features to classify human emotions from voice signals.",
      "Achieved high accuracy across multiple standard benchmark datasets by implementing robust audio preprocessing and feature extraction techniques.",
      "Demonstrated potential cross-domain applications in healthcare diagnostics, natural human-computer interaction (HCI), and remote virtual patient consultations."
    ],
    impact: "Provides automated, high-precision emotional state assessment using only natural voice signals, advancing acoustic healthcare diagnostics.",
    detailsLabel: "Acoustic Signal Analyzer",
    githubUrl: "https://github.com/pijush101"
  },
  {
    id: "fraud-detection",
    title: "Credit Card Fraud Detection & Analytics",
    subtitle: "Large-Scale Transaction Auditing & Risk Modeling",
    technologies: ["SQL", "MySQL", "Data Analysis", "Risk Assessment"],
    description: [
      "Queried and analyzed a dataset of over 100,000+ transactional records using advanced SQL queries to systematically uncover latent fraudulent patterns.",
      "Segmented transactions by transactional volume, merchant type, geographic location, and temporal indicators to flag high-risk accounts and anomalous actions.",
      "Identified New York as the highest-risk region and high-value transactions (> $10,000) as the most fraud-prone, recommending targeted authentication guardrails."
    ],
    impact: "Unlocks real-time detection paradigms, reducing systemic risk by targeting high-hazard regions and specific transaction brackets.",
    detailsLabel: "Fraud Risk Engine",
    githubUrl: "https://github.com/pijush101"
  },
  {
    id: "blinkit-dashboard",
    title: "Blinkit Grocery Delivery Performance Dashboard",
    subtitle: "Interactive Power BI Executive Analytics",
    technologies: ["Power BI", "DAX", "Power Query", "Data Modeling"],
    description: [
      "Engineered an interactive Power BI dashboard featuring executive KPIs monitoring total revenue, average order value, customer demographics, and delivery metrics.",
      "Designed dynamic filtering, custom slicers, and hierarchical drill-down parameters to empower deep operational exploration.",
      "Identified critical actionable insights regarding top-performing urban sectors and high-frequency returning cohorts to optimize routing and supply logistics."
    ],
    impact: "Empowers immediate corporate decision-making and reduces logistics waste through deep, self-serve visual analytics.",
    detailsLabel: "KPI Dashboard Simulator",
    githubUrl: "https://github.com/pijush101"
  },
  {
    id: "ames-housing",
    title: "Exploratory Data Analysis – Ames Housing",
    subtitle: "Statistical Modeling & Regression Driver Discovery",
    technologies: ["Python", "Pandas", "Matplotlib", "Seaborn", "EDA"],
    description: [
      "Conducted an extensive end-to-end exploratory analysis of 2,930 real estate records consisting of 80+ unique feature variables.",
      "Managed rigorous data cleaning, designed missing value imputations, performed feature engineering, and executed hypothesis tests.",
      "Discovered that overall building quality, total square footage, and neighborhood proximity are the dominant mathematical drivers of ultimate home sales prices."
    ],
    impact: "Establishes a highly predictive baseline for real estate valuations, eliminating modeling noise and targeting core value drivers.",
    detailsLabel: "Valuation Driver Estimator",
    githubUrl: "https://github.com/pijush101"
  },
  {
    id: "full-stack-web",
    title: "Full Stack Web Application Development",
    subtitle: "Enterprise Applications at SmartED Innovations",
    technologies: ["HTML", "CSS", "JavaScript", "Node.js", "REST APIs", "SQL"],
    description: [
      "Developed and optimized multiple responsive, server-rendered and single-page full-stack web applications during an intensive internship.",
      "Constructed reliable Node.js backend services, developed RESTful API structures, and maintained robust relational databases.",
      "Leveraged strict Git version controls and standard CI/CD concepts to ensure smooth, professional deployment lifecycles."
    ],
    impact: "Accelerated software deployment cycles at SmartED Innovations and enhanced user access metrics for client platforms.",
    detailsLabel: "Full-Stack Web Console",
    githubUrl: "https://github.com/pijush101"
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Languages",
    iconName: "Code2",
    skills: ["Python", "Java", "C", "C++", "SQL", "NoSQL", "HTML", "CSS", "JavaScript"]
  },
  {
    title: "Libraries & Frameworks",
    iconName: "Binary",
    skills: ["TensorFlow", "scikit-learn", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Librosa", "Streamlit"]
  },
  {
    title: "Tools & Platforms",
    iconName: "Cpu",
    skills: ["Power BI", "MySQL", "Google BigQuery", "Excel", "VBA", "Power Query", "DAX", "Jupyter Notebook", "VS Code", "Google Colab", "Git"]
  },
  {
    title: "Specialized Coursework",
    iconName: "BookOpen",
    skills: ["Database Management Systems (DBMS)", "Object-Oriented Programming (OOP)", "Big Data Analytics", "Predictive Modeling", "Applied Statistics"]
  }
];

export const EDUCATION: EducationItem[] = [
  {
    institution: "Sikkim Manipal Institute of Technology",
    degree: "Bachelor of Computer Applications (BCA)",
    period: "Aug 2021 – May 2024",
    location: "Majitar, East Sikkim",
    score: "CGPA: 7.0"
  },
  {
    institution: "St Paul’s KG and Day School",
    degree: "ISC – Commerce",
    period: "July 2019 – May 2021",
    location: "Kolkata, West Bengal",
    score: "Percentage: 79%"
  }
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "Internet of Things and Applications",
    provider: "PDPM Indian Institute of Information Technology"
  },
  {
    title: "Data Analytics Certification (Python, Excel, SQL, Power BI, VBA, Generative AI)",
    provider: "Ivy Professional School"
  },
  {
    title: "Exploratory Data Analysis for Machine Learning",
    provider: "IBM"
  },
  {
    title: "Full Stack Web Development",
    provider: "SmartED Innovations"
  }
];

export const JOBS_QUOTES = [
  {
    text: "Design is not just what it looks like and feels like. Design is how it works.",
    source: "Steve Jobs"
  },
  {
    text: "Simple can be harder than complex: You have to work hard to get your thinking clean to make it simple. But it's worth it in the end because once you get there, you can move mountains.",
    source: "Steve Jobs"
  },
  {
    text: "Details matter, it's worth waiting to get it right.",
    source: "Steve Jobs"
  },
  {
    text: "The only way to do great work is to love what you do.",
    source: "Steve Jobs"
  },
  {
    text: "Innovation distinguishes between a leader and a follower.",
    source: "Steve Jobs"
  }
];
