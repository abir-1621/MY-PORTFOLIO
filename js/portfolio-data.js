window.portfolioData = {
  name: "Md Abir",
  location: "Erlangen, Germany",
  email: "abirkhan88821@gmail.com",

  // Put your photo at: assets/profile.jpg (or .png / .webp)
  profileImage: "assets/profile.png",

  title: "Working Student, AI Automation Engineer | Data Science Master's Student | Startup Co-Founder",

  shortHeadline: "Engineering data and AI systems for smarter financial decisions.",

  heroDescription:
    "I am a Data Science Master's student at FAU Erlangen-Nuremberg focused on AI engineering, data engineering, LLMs, deep learning, and machine learning for finance. My background in software engineering, startup leadership, and business automation helps me build data products that connect technical systems with real business decisions.",

  about:
    "I am a hands-on technologist and aspiring Data Scientist currently pursuing my M.Sc. in Data Science at Friedrich-Alexander-Universitat Erlangen-Nuremberg. My background combines software engineering, AI/ML exploration, product thinking, and entrepreneurial leadership. During my bachelor's studies, I co-founded HiLinkz Ltd and helped build RyoGas, a platform designed to automate sales tracking for gas stations in Bangladesh. I am now expanding that product-builder mindset into data engineering, AI engineering, workflow automation, and decision intelligence, using tools and patterns such as n8n, Zapier, API integrations, automated reporting, LLM-assisted workflows, and business dashboards.",

  focusAreas: [
    "AI/Data Engineering",
    "Machine Learning in Finance",
    "Deep Learning",
    "LLMs & RAG",
    "Workflow Automation",
    "n8n & Zapier",
    "Data Visualization",
    "Business Intelligence",
    "Startup Product Development"
  ],

  stats: [
    {
      label: "Startup Founded",
      value: "1",
      description: "Co-founded HiLinkz Ltd in Bangladesh"
    },
    {
      label: "Team Growth",
      value: "3 to 7+",
      description: "Expanded startup team while maintaining strong retention"
    },
    {
      label: "Training Time Reduced",
      value: "30%",
      description: "Through improved mobile UI/UX design"
    },
    {
      label: "Experience Since",
      value: "2019",
      description: "Software, product, and startup experience"
    }
  ],

  experience: [
    {
      company: "Hasso Plattner Foundation",
      role: "Working Student, AI Automation Engineer",
      previousRole: "Working student position",
      location: "",
      period: "Aug 1 – Present",
      description:
        "I develop digital solutions and automation for manual operational processes.",
      highlights: [],
      technologies: ["AI Automation"]
    },
    {
      company: "HiLinkz Ltd",
      role: "Co-Founder & Product Engineer",
      previousRole: "Promoted from Lead Developer",
      location: "Dhaka, Bangladesh",
      period: "Dec 2019 – Dec 2025",
      description:
        "Co-founded a technology startup focused on Bangladesh's fuel industry and led the development of RyoGas, a mobile-first platform for automating gas station sales tracking and operational reporting.",
      highlights: [
        "Built RyoGas from scratch as lead developer.",
        "Built cross-platform mobile applications using Java, Flutter, Dart, and Firebase.",
        "Mapped manual fuel station workflows into structured digital processes for sales, reporting, and operational visibility.",
        "Explored automation opportunities similar to n8n and Zapier workflows, including API-driven notifications, recurring reports, and data handoffs between business tools.",
        "Designed intuitive UI/UX that reduced user training time by 30%.",
        "Implemented offline-first architecture for uninterrupted operations in low-connectivity areas.",
        "Led the transition toward AI features using TensorFlow and OpenCV for inventory forecasting.",
        "Secured government funding through successful startup pitches.",
        "Expanded the team from 3 to 7+ employees while maintaining strong employee retention."
      ],
      technologies: [
        "Flutter",
        "Dart",
        "Java",
        "Firebase",
        "TensorFlow",
        "OpenCV",
        "Workflow Automation",
        "API Integration",
        "Business Reporting",
        "Android",
        "UI/UX",
        "Offline-first Architecture"
      ]
    }
  ],

  projects: [
    {
      title: "InvoxAI",
      subtitle: "Invoice Checks Before SAP",
      category: "AI Automation",
      categorySlug: "automation finance operations",
      description:
        "An invoice pre-check that spots missing fields, calculation issues, tax questions, sanctions risks, vendor signals, and policy exceptions before an invoice reaches SAP.",
      problem:
        "Invoice issues become harder to resolve when they are discovered late in the accounting process or split across several manual checks.",
      solution:
        "Review an invoice, optionally compare it with a contract, and bring several operational and compliance checks into one clear pre-check while keeping human payment approval in place.",
      impact: [
        "Brings invoice issues forward while they are still easier to correct.",
        "Combines financial, compliance, vendor, and internal-policy checks in one review.",
        "Keeps a person responsible for approving every payment."
      ],
      technologies: [
        "Invoice Review",
        "Compliance Logic",
        "Policy Checks",
        "Human in the Loop"
      ],
      role: "AI Automation Engineer",
      organization: "Hasso Plattner Foundation",
      featured: true,
      caseStudy: "/work/invoxai.html",
      link: "https://invoxai.plattner.com/",
      logo: "assets/invoxai-mark.svg",
      image: "assets/invoxai-mark.svg"
    },
    {
      title: "IELTS Anywhere",
      subtitle: "A Clearer Path Through IELTS Preparation",
      category: "Education Technology",
      categorySlug: "startup education product",
      description:
        "A founder-led IELTS preparation product designed to turn scattered practice into a focused routine, helping learners understand what to work on next and why.",
      problem:
        "IELTS learners face an overload of lessons, tips, sample answers, and mock tests, but still struggle to turn that material into a preparation plan they can trust.",
      solution:
        "Shape preparation around a simple learning loop: understand the target, practise with intent, receive useful feedback, and use that feedback to choose the next step.",
      impact: [
        "Reframes IELTS preparation as a decision problem rather than a content problem.",
        "Connects practice, feedback, and progress in one coherent learning experience.",
        "Makes the next useful action clearer for a learner preparing under pressure."
      ],
      technologies: [
        "Product Strategy",
        "Learning Experience",
        "Exam Preparation",
        "Web Product"
      ],
      role: "Founder",
      featured: true,
      caseStudy: "/work/ielts-anywhere.html",
      link: "https://www.ieltsanywhere.com/",
      logo: "assets/ielts-anywhere-mark.svg",
      image: "assets/ielts-anywhere-mark.svg"
    },
    {
      title: "RyoGas",
      subtitle: "Fuel Station Sales Automation Platform",
      category: "Startup Product",
      categorySlug: "startup",
      description:
        "A fuel industry automation platform designed to digitize sales tracking, reporting, and operational workflows for gas stations in Bangladesh.",
      problem:
        "Gas stations often rely on manual sales tracking, which can be slow, error-prone, and difficult to manage in low-connectivity environments.",
      solution:
        "Built a mobile-first system with offline-first architecture, Firebase backend support, and user-friendly workflows for fuel station operations.",
      impact: [
        "Reduced user training time by 30% through simpler mobile workflows.",
        "Enabled uninterrupted operations in low-connectivity environments.",
        "Helped transform a university startup idea into an operational technology company."
      ],
      technologies: [
        "Flutter",
        "Dart",
        "Java",
        "Firebase",
        "Android",
        "iOS",
        "Firestore",
        "Firebase Auth",
        "Realtime Database"
      ],
      role: "Lead Developer / Co-Founder",
      featured: false,
      caseStudy: "/work/ryogas.html",
      link: "https://www.ryogas.com/",
      logo: "assets/ryogas-logo.svg",
      image: "assets/ryogas-logo.svg"
    },
    {
      title: "AI Inventory Forecasting Concept",
      subtitle: "Machine Learning for Fuel Business Operations",
      category: "AI/ML",
      categorySlug: "ai",
      description:
        "An AI-focused extension concept for RyoGas, using machine learning and computer vision to support inventory forecasting and smarter business decisions.",
      problem:
        "Fuel businesses need better ways to forecast demand, manage inventory, and reduce operational uncertainty.",
      solution:
        "Explored AI features using TensorFlow and OpenCV to support predictive inventory insights.",
      impact: [
        "Connected business operations with machine learning opportunities.",
        "Introduced AI-driven thinking into an existing startup product.",
        "Created a roadmap for intelligent fuel station management."
      ],
      technologies: [
        "Python",
        "TensorFlow",
        "OpenCV",
        "Machine Learning",
        "Data Analysis"
      ],
      role: "Product Lead / AI Feature Planner",
      featured: false,
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop"
    },
    {
      title: "Voice-Enabled E-Commerce App",
      subtitle: "Mobile Shopping with Voice Interaction",
      category: "Mobile App",
      categorySlug: "mobile",
      description:
        "A mobile app concept focused on improving e-commerce accessibility through voice-enabled user interaction.",
      problem:
        "Traditional shopping interfaces can be difficult for users who prefer faster, more natural, or accessibility-friendly navigation.",
      solution:
        "Designed a voice-enabled mobile shopping experience supported by mobile app development and backend integration.",
      impact: [
        "Improved accessibility through voice-based interaction.",
        "Explored automation in e-commerce user journeys.",
        "Combined mobile development with AI-inspired user experience."
      ],
      technologies: [
        "Flutter",
        "Firebase",
        "Voice Interface",
        "API Integration",
        "Mobile UI/UX"
      ],
      role: "Mobile App Developer",
      featured: false,
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop"
    },
    {
      title: "Mobile UX Optimization Case Study",
      subtitle: "Reducing User Training Time Through Better Design",
      category: "UI/UX",
      categorySlug: "uiux",
      description:
        "A UX-focused case study based on designing simpler mobile workflows for non-technical users in operational environments.",
      problem:
        "Operational users need simple, clear, and fast interfaces, especially when working in busy business environments.",
      solution:
        "Designed intuitive mobile workflows, simplified data entry, and reduced friction in daily usage.",
      impact: [
        "Reduced user training time by 30%.",
        "Improved usability for non-technical users.",
        "Connected product design decisions with measurable business outcomes."
      ],
      technologies: [
        "UI/UX",
        "Mobile Design",
        "User Flow",
        "Product Design",
        "Flutter"
      ],
      role: "UI/UX Designer / Developer",
      featured: false,
      image: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=800&h=600&fit=crop"
    }
  ],

  education: [
    {
      degree: "M.Sc. in Data Science",
      institution: "Friedrich-Alexander-Universitat Erlangen-Nuremberg",
      location: "Erlangen, Germany",
      period: "2024 - Present",
      description:
        "Focused on Machine Learning, scalable AI systems, data science, and applied analytics."
    },
    {
      degree: "B.Sc. in Computer Science",
      institution: "North South University",
      location: "Dhaka, Bangladesh",
      period: "2016 - 2021",
      description:
        "Graduated with CGPA 3.5 out of 4. Built a strong foundation in computer science, software development, and project implementation."
    },
    {
      degree: "Foundations of User Experience Design",
      institution: "Google / Coursera",
      period: "2021",
      description:
        "Completed UX design training focused on user-centered design, usability, and digital product experience."
    }
  ],

  skills: {
    dataScienceAI: {
      title: "AI, ML & Finance",
      icon: "chart",
      gradient: "from-emerald-500 to-teal-600",
      items: [
        "Python",
        "Machine Learning in Finance",
        "Deep Learning",
        "LLMs",
        "RAG",
        "TensorFlow",
        "PyTorch",
        "scikit-learn",
        "NumPy",
        "Pandas",
        "Time Series Analysis",
        "Financial Analytics"
      ]
    },
    dataEngineering: {
      title: "Data Engineering & BI",
      icon: "layers",
      gradient: "from-accent to-indigo-600",
      items: [
        "SQL",
        "MySQL",
        "PostgreSQL",
        "ETL Pipelines",
        "Data Modeling",
        "Power BI",
        "Tableau",
        "Excel Analytics",
        "dbt",
        "Apache Airflow",
        "PySpark"
      ]
    },
    automationTools: {
      title: "Automation & SaaS",
      icon: "code",
      gradient: "from-pink-500 to-rose-500",
      items: [
        "n8n",
        "Zapier",
        "REST APIs",
        "Webhook Automation",
        "AI Agents",
        "LangChain",
        "OpenAI API",
        "SaaS Workflows",
        "CRM Automation",
        "Postman"
      ]
    },
    softwareDelivery: {
      title: "Software Delivery",
      icon: "mobile",
      gradient: "from-violet-500 to-purple-600",
      items: [
        "JavaScript",
        "Python APIs",
        "Git",
        "GitHub",
        "Docker",
        "Firebase",
        "Cloud Basics",
        "Agile",
        "Jira",
        "Confluence",
        "CI/CD Basics"
      ]
    },
    productUx: {
      title: "Product, UX & Research",
      icon: "layers",
      gradient: "from-sky-500 to-cyan-600",
      items: [
        "User Research",
        "Product Discovery",
        "Workflow Mapping",
        "Dashboard UX",
        "Figma",
        "Usability Testing",
        "Business Process Analysis",
        "Stakeholder Communication"
      ]
    },
    leadership: {
      title: "Leadership & Startup",
      icon: "users",
      gradient: "from-amber-500 to-orange-600",
      items: [
        "Startup Leadership",
        "Lean Startup Method",
        "Investor Pitching",
        "Team Management",
        "Cross-functional Collaboration",
        "Critical Thinking",
        "Adaptability"
      ]
    }
  },

  articles: [
    {
      slug: "fuel-station-operations",
      title: "What I learned building software for fuel station operations",
      category: "Founder Notes",
      readTime: "5 min read",
      status: "Drafting",
      description:
        "Lessons from translating a low-connectivity, manual business process into a mobile-first automation product.",
      topics: ["RyoGas", "Operations", "Mobile UX"],
      content: [
        "Building for fuel station operations taught me that software quality is not only about clean screens or clean code. It is about understanding how work actually happens when connectivity is unstable, users are busy, and business owners need reliable numbers at the end of the day.",
        "RyoGas started from a practical operational problem: sales tracking was too manual, too fragmented, and too dependent on repeated human entry. My role was to translate that business workflow into a mobile-first product that could support daily operations without making the user feel like they were learning a complicated system.",
        "The most important product lesson was that automation should reduce pressure, not add another layer of complexity. That thinking now influences how I approach data engineering, workflow automation, dashboards, and AI systems for business decision-making."
      ]
    },
    {
      slug: "business-dashboard-decisions",
      title: "Designing dashboards that help business owners decide faster",
      category: "Data & Product",
      readTime: "6 min read",
      status: "Planned",
      description:
        "How I think about turning business data into clear views for finance, sales, and operational decisions.",
      topics: ["Data Visualization", "BI", "Decision Support"],
      content: [
        "A useful dashboard is not a gallery of charts. It is a decision surface. The first question I ask is not which chart looks good, but what decision the viewer needs to make and what signal will help them make it faster.",
        "For business and financial data, the strongest dashboards usually connect three layers: current performance, trend direction, and the operational reason behind the change. Tools like Power BI, SQL, Python, and Excel become much more valuable when they are connected to a clear business question.",
        "My goal is to design dashboards that feel simple for stakeholders while being technically reliable underneath: structured data, clear metrics, responsible aggregation, and visual hierarchy that makes the important signal easy to find."
      ]
    },
    {
      slug: "ai-automation-roadmap",
      title: "From mobile apps to AI automation: my current learning roadmap",
      category: "Learning Log",
      readTime: "4 min read",
      status: "Planned",
      description:
        "A practical roadmap covering n8n, Zapier, AI engineering, deep learning, and applied data science projects.",
      topics: ["AI Automation", "n8n", "Deep Learning"],
      content: [
        "My current learning direction connects software engineering, data science, and workflow automation. I am focusing on the practical stack that helps businesses move from manual work to intelligent systems: APIs, n8n, Zapier, data pipelines, LLM workflows, and analytics dashboards.",
        "The automation layer is important because many business problems are not solved by a model alone. They need reliable data movement, notifications, approvals, summaries, and integrations between tools. That is where workflow automation becomes a bridge between AI capability and daily business value.",
        "On the AI side, I am building depth in deep learning, LLMs, RAG, and applied machine learning, especially where these ideas can support financial analysis, business intelligence, forecasting, and decision support."
      ]
    }
  ],

  languages: [
    { language: "Bengali", level: "Native" },
    { language: "English", level: "Professional Working Proficiency" },
    { language: "German", level: "A1" }
  ],

  targetRoles: [
    "Data Engineering Working Student",
    "AI Engineering Intern",
    "Machine Learning Intern - Finance",
    "LLM / RAG Developer",
    "Business Intelligence Working Student",
    "AI Automation Developer",
    "Product-minded Data Scientist"
  ],

  contactCTA:
    "I am open to working student roles, internships, and collaboration opportunities in AI/Data Engineering, machine learning in finance, LLM applications, workflow automation, and business intelligence.",

  resumeButtonText: "Download Resume (PDF)",
  resumeUrl: "/assets/resume/MD_Abir_Resume.pdf",
  projectsButtonText: "View Projects",
  contactButtonText: "Contact Me",

  availability: "Open to working student & internship roles",
  github: "https://github.com/abir-1621",
  linkedin: "https://www.linkedin.com/in/i-am-md-abir/"
};
