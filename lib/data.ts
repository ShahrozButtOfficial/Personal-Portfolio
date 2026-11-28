/**
 * All portfolio content lives here. Edit text, links and projects in this
 * file and the whole site updates; no need to touch the components.
 */

export const site = {
  name: "Shahroz Butt",
  fullName: "Muhammad Shahroz Butt",
  title: "Software engineer",
  url: "https://stb-dev.netlify.app",
  email: "bshahroz48@gmail.com",
  github: "https://github.com/ShahrozButtOfficial",
  linkedin: "https://www.linkedin.com/in/muhammad-shahroz-butt-5b7216419/",
  resume: "/assets/Shahroz-Butt-CV.pdf",
  /** Formspree endpoint used by the contact form */
  formEndpoint: "https://formspree.io/f/mzzjyakp",
  availability: "Open to new opportunities",
} as const

export const navLinks = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "research", label: "Research" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const

export const hero = {
  tagline: "Software engineer building cloud apps and machine-learning systems.",
  lead: "Software engineer building",
  roles: ["cloud applications.", "machine-learning systems.", "full-stack products.", "NLP research."],
  intro:
    "I develop React, C# and Azure applications at Systems Limited. Outside work I build full-stack products and research how well transformer models detect fake news.",
}

/* ------------------------------------------------------------------ */
/* Experience                                                          */
/* ------------------------------------------------------------------ */

export type ExperienceItem = {
  org: string
  role: string
  period: string
  current?: boolean
  points: string[]
  stack?: string[]
}

export const experience: ExperienceItem[] = [
  {
    org: "Systems Limited",
    role: "Cloud App Developer",
    period: "2026 – Present",
    current: true,
    points: ["Develop and maintain cloud applications."],
    stack: ["React", "Vite", "C#", "Azure"],
  },
  {
    org: "DevelopersHub Corporation",
    role: "Data Science & Analytics Intern",
    period: "Mar – Apr 2026",
    points: [
      "Completed a 6-week internship in data science and analytics.",
      "Worked on data preprocessing, feature engineering and exploratory data analysis to extract insights.",
      "Built machine-learning models and evaluated them with accuracy, precision and recall.",
    ],
  },
  {
    org: "CodeAlpha",
    role: "Data Science Intern",
    period: "2026",
    points: [
      "Analyzed and visualized data to support business decisions.",
      "Worked with cross-functional teams to identify data needs and deliver insights.",
      "Predicted trends and patterns with statistical models and machine-learning algorithms.",
    ],
  },
]

export const education = {
  degree: "B.S. Computer Science",
  school: "University of Central Punjab, Lahore",
  period: "Nov 2022 – Aug 2026",
  gpa: "3.33 / 4.0",
  courses: [
    "Data Structures",
    "Algorithms & Analysis",
    "Artificial Intelligence",
    "Data Science",
    "Operating Systems",
    "Computer Networking",
    "Information Security",
    "Object Oriented Programming",
  ],
}

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */

export type Project = {
  slug: string
  title: string
  year: string
  summary: string
  points?: string[]
  image: string
  imageAlt: string
  /** Text shown in the faux browser/window bar */
  frameLabel: string
  tags: string[]
  live?: string
  source?: string
}

export const featuredProjects: Project[] = [
  {
    slug: "trak",
    title: "TRAK",
    year: "2025 – Present",
    summary:
      "Truth and Real-time Alert Keeper: a news aggregation platform for Android, iOS and the web, with personalized feeds and machine-learning credibility scoring.",
    points: [
      "React Native mobile app and a React + Vite web app with authentication, personalized feeds, search and an admin analytics dashboard.",
      "Django REST Framework API with JWT auth and MongoDB, with real-time updates over Django Channels and Redis.",
      "Automated news ingestion through feed parsing and scraping, plus credibility scoring with PyTorch and Transformers.",
    ],
    image: "/projects/trak.webp",
    imageAlt: "TRAK sign-in screen on a black background with the TRAK logo",
    frameLabel: "trak-flax.vercel.app",
    tags: ["React Native", "React", "TypeScript", "Vite", "Django", "MongoDB", "Redis", "PyTorch", "Kotlin"],
    live: "https://trak-flax.vercel.app/",
  },
  {
    slug: "pine-tree-house",
    title: "Pine-Tree House",
    year: "2025 – Present",
    summary:
      "A full-stack booking platform for a premium villa rental business, covering the whole booking lifecycle from inquiry to payment confirmation.",
    points: [
      "Responsive website with interactive galleries and real-time availability.",
      "Node.js and Express backend on MySQL, with Stripe payments and automated email and SMS notifications.",
      "Admin dashboard for reservations, pricing and guests, secured with JWT authentication, secure password storage and rate limiting.",
    ],
    image: "/projects/pine-tree-house.webp",
    imageAlt: "Pine-Tree House villa rental website home page",
    frameLabel: "pine-tree-house.netlify.app",
    tags: ["HTML5", "CSS", "JavaScript", "Node.js", "Express", "MySQL", "Stripe"],
    live: "https://pine-tree-house.netlify.app/",
  },
  {
    slug: "tailorized",
    title: "Tailorized",
    year: "2025",
    summary:
      "An Electron desktop application that lets tailor shops manage customers, measurements and orders.",
    points: [
      "React front end with an Express API and an SQLite database, packaged as a desktop app with Electron.",
      "Designed the data workflows around fast in-shop order handling and tracking.",
    ],
    image: "/projects/tailorized.webp",
    imageAlt: "Tailorized desktop app dashboard for managing customers and orders",
    frameLabel: "Tailorized for desktop",
    tags: ["React", "Node.js", "Express", "SQLite", "Electron"],
    live: "https://tailorized-client.vercel.app/",
  },
]

export const moreProjects: Project[] = [
  {
    slug: "msquizflix",
    title: "Msquizflix Quiz App",
    year: "2024",
    summary:
      "A responsive quiz web app with section-based multiple-choice questions, modeled on a university entrance test.",
    image: "/projects/msquizflix.webp",
    imageAlt: "Msquizflix quiz application",
    frameLabel: "msquizflix.netlify.app",
    tags: ["React", "CSS", "JavaScript"],
    live: "https://msquizflix.netlify.app/",
  },
  {
    slug: "milkish",
    title: "Milkish Budget Manager",
    year: "2024",
    summary:
      "Tracks and manages monthly milk expenses, with a Vue.js front end, an Express.js backend and MongoDB.",
    image: "/projects/milkish.webp",
    imageAlt: "Milkish milk budget management web app",
    frameLabel: "mbudget.netlify.app",
    tags: ["Vue.js", "Express", "MongoDB"],
    live: "https://mbudget.netlify.app/",
  },
  {
    slug: "result-generator",
    title: "Result Generator",
    year: "2024",
    summary:
      "A Vue.js marks-entry form that builds a table for any number of subjects and exports a formatted PDF report with totals, percentage and a signature block.",
    image: "/projects/result-generator.webp",
    imageAlt: "Result Generator marks entry form",
    frameLabel: "github.com/ShahrozButtOfficial",
    tags: ["Vue.js", "TypeScript", "Tailwind CSS", "jsPDF"],
    source: "https://github.com/ShahrozButtOfficial/ResultGenerator/tree/master",
  },
  {
    slug: "retail-bill",
    title: "Retail Bill System",
    year: "2023",
    summary:
      "A Python Tkinter desktop billing app with itemized bills, tax calculation and bill lookup by number, covering cosmetics, grocery and beverage items.",
    image: "/projects/retail-bill.webp",
    imageAlt: "Retail Bill System desktop application",
    frameLabel: "github.com/ShahrozButtOfficial",
    tags: ["Python", "Tkinter"],
    source: "https://github.com/ShahrozButtOfficial/Retail-Billing-System",
  },
]

/* ------------------------------------------------------------------ */
/* Research & applied ML                                               */
/* ------------------------------------------------------------------ */

export const research = {
  title: "Fake news detection with transformer models",
  summary:
    "A reproducible benchmark of ten transformer models on binary fake-news classification. I aggregated and processed public datasets, then ran stratified 10k and 30k experiments and compared the models on six metrics.",
  results: [
    { sample: "10k samples", note: "Strongest result", model: "RoBERTa-base", accuracy: 89.13, f1: 89.78 },
    { sample: "30k samples", note: "Strongest balance", model: "XLM-RoBERTa-base", accuracy: 88.62, f1: 89.59 },
  ],
  models: [
    "RoBERTa-base",
    "XLM-RoBERTa-base",
    "RemBERT",
    "TinyBERT",
    "MobileBERT",
    "SciBERT",
    "DistilBERT",
    "ConvBERT",
    "AdaBERT",
    "FastBERT",
  ],
  metrics: ["Accuracy", "Precision", "Recall", "F1", "AUC", "MCC"],
  stack: ["Python", "PyTorch", "Hugging Face Transformers", "scikit-learn", "Pandas", "NumPy"],
}

export const mlProjects = [
  {
    title: "Credit Risk Prediction",
    what: "Loan default classification with Logistic Regression and a Decision Tree, compared using confusion matrices.",
    result: "0.89 accuracy with Logistic Regression",
    stack: ["Scikit-learn", "Pandas", "Seaborn"],
  },
  {
    title: "Customer Churn Prediction",
    what: "Preprocessing with encoding and scaling, then model comparison. Age, Balance and CreditScore came out as the top churn drivers.",
    result: "0.866 accuracy with Random Forest",
    stack: ["Scikit-learn", "Pandas"],
  },
  {
    title: "Bank Marketing, Explained",
    what: "Predicted term-deposit subscription with Logistic Regression and Random Forest, then explained the outputs with SHAP force plots.",
    result: "Random Forest led on F1 and ROC-AUC",
    stack: ["Scikit-learn", "SHAP"],
  },
  {
    title: "Iris Dataset EDA",
    what: "Scatter plots, KDE histograms and species-wise box plots to show class patterns and feature separability.",
    result: "Exploratory analysis",
    stack: ["Pandas", "Matplotlib", "Seaborn"],
  },
]

/* ------------------------------------------------------------------ */
/* About & skills                                                      */
/* ------------------------------------------------------------------ */

export const about = {
  paragraphs: [
    "I'm a software engineer who works across the stack and into machine learning. At Systems Limited I develop and maintain cloud applications with React, Vite, C# and Azure.",
    "Outside work I build complete products: a cross-platform news app, a villa booking platform with payments, and an Electron desktop app for tailor shops. I also research how well transformer models detect fake news.",
    "I like projects where the interface, the backend and the data all have to work together, and where the result solves a real operational problem for the people using it.",
  ],
  focus: [
    {
      title: "Web and mobile",
      text: "React, Next.js and Vue web apps, and React Native apps for Android and iOS.",
    },
    {
      title: "Cloud and backend",
      text: "Node.js, Express, Django REST and C# services on Azure, with authentication, payments and real-time updates.",
    },
    {
      title: "Machine learning",
      text: "NLP with Transformers, plus classification and explainability work in scikit-learn, PyTorch and SHAP.",
    },
    {
      title: "Desktop tools",
      text: "Electron and Python desktop apps for billing and order management.",
    },
  ],
}

export const skills = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "Python", "C#", "C / C++", "SQL", "HTML", "CSS"] },
  {
    group: "Frontend",
    items: ["React", "Next.js", "Vite", "Vue", "React Native", "Tailwind CSS", "Framer Motion", "three.js"],
  },
  {
    group: "Backend and cloud",
    items: ["Node.js", "Express", "Django REST Framework", "JWT", "WebSockets", "Azure", "Electron.js"],
  },
  { group: "Data stores", items: ["MongoDB", "MySQL", "SQLite", "Redis"] },
  {
    group: "Data and ML",
    items: ["PyTorch", "Hugging Face Transformers", "scikit-learn", "Pandas", "NumPy", "SHAP", "Matplotlib", "NLP"],
  },
  { group: "Tools", items: ["Git and GitHub", "Bitbucket", "Postman", "Jupyter", "ESLint", "VS Code"] },
  {
    group: "Familiar with",
    items: ["Angular", "NestJS", "AWS", "DynamoDB", "Docker", "CI/CD"],
  },
]
