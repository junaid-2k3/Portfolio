export const siteConfig = {
  name: "Junaid Ahmad",
  title: "Machine Learning & AI Engineer",
  location: "Hayatabad, Peshawar, Pakistan",
  description:
    "Portfolio of Junaid Ahmad — CS student at FAST NUCES Peshawar building across classical machine learning, deep learning, NLP, agentic AI systems, and MLOps tooling.",
  siteUrl: "https://junaid-ahmad.netlify.app",
  roles: ["CS Student", "AI/ML Engineer", "Developer"],
  tagline: "I build software and explore AI.",
  aboutShort:
    "I'm a Computer Science student at FAST NUCES Peshawar working across machine learning, NLP and agentic AI systems. I write here about what I build and learn along the way.",
  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "Projects", href: "/projects" },
    { label: "Contact", href: "/#contact" },
  ],
  blog: {
    postsPerPage: 10,
  },
  // Comments use Giscus (GitHub Discussions). Fill these in from https://giscus.app
  // once Discussions are enabled on the repo; comments stay hidden while empty.
  giscus: {
    repo: "",
    repoId: "",
    category: "",
    categoryId: "",
  },
  social: {
    email: "p240662@pwr.nu.edu.pk",
    phone: "+92-302-8539528",
    linkedin: "https://linkedin.com/in/junaid-ahmad-713993327",
    twitter: undefined,
    github: "https://github.com/junaid-2k3",
  },
  aboutMe:
    "I'm a Computer Science student at FAST National University of Computer and Emerging Sciences (NUCES), Peshawar, pursuing a B.S. in CS with a minor in Artificial Intelligence. My work spans classical machine learning, deep learning, NLP, computer vision, and agentic AI systems — from training predictive models and implementing a Transformer from scratch to building RAG pipelines and multi-agent automation. Alongside that I work with MLOps tooling and full-stack RESTful web development, and I'm driven by clean code, hands-on problem-solving, and learning by building real things.",
  aboutMeSarcastic:
    "Read Attention Is All You Need once and has been insufferable ever since. Currently teaching a computer to read Urdu; the computer is not enjoying it.",
  skills: [
    {
      category: "Languages",
      items: ["Python", "C++", "JavaScript", "SQL"],
    },
    {
      category: "ML & Deep Learning",
      items: [
        "Scikit-learn",
        "PyTorch",
        "XGBoost",
        "Pandas",
        "NumPy",
        "CNNs",
        "RNNs/LSTMs",
        "Transformers",
        "Computer Vision (YOLO)",
        "Classical NLP (TF-IDF)",
      ],
    },
    {
      category: "Agentic AI & LLMs",
      items: [
        "LangChain",
        "RAG",
        "Multi-Agent Systems",
        "Prompt Engineering",
        "LLM APIs",
      ],
    },
    {
      category: "MLOps & Tooling",
      items: ["Git", "GitHub", "DVC", "MLflow", "Linux (CLI)"],
    },
    {
      category: "Web Development",
      items: [
        "HTML",
        "CSS",
        "JavaScript",
        "Node.js",
        "Express.js",
        "RESTful APIs",
        "MySQL",
      ],
    },
    {
      category: "Other Tools",
      items: ["Figma", "Claude Code"],
    },
  ],
  projects: [
    {
      category: "Agentic AI & LLM",
      name: "RAG Chatbot for University Website",
      featured: true,
      description:
        "A Retrieval-Augmented Generation chatbot that answers student queries by grounding an LLM's responses in content scraped from the university website. Built a document chunking, embedding, and semantic-retrieval pipeline orchestrated with LangChain, reducing hallucinated answers by anchoring generation in retrieved context.",
      skills: ["Python", "LangChain", "LLM APIs", "Embeddings"],
    },
    {
      category: "Agentic AI & LLM",
      name: "Multi-Agent Job/Internship Application System",
      featured: true,
      description:
        "A multi-agent pipeline that autonomously scrapes job and internship postings, matches them against a candidate profile, submits applications, and tracks status end-to-end. Distinct agent roles — scraping, profile matching, applying, tracking — are orchestrated with LangChain to automate a workflow that is normally fully manual.",
      skills: ["Python", "LangChain", "Web Scraping", "Automation"],
    },
    {
      category: "Deep Learning, NLP & Computer Vision",
      name: "Transformer & LLM Architecture Study",
      featured: true,
      description:
        "Implemented a Transformer from scratch — encoder-decoder, multi-head self-attention, positional encoding — after reading the foundational papers including Attention Is All You Need. Studied the LLaMA 2 architecture to build a working understanding of modern decoder-only LLM design.",
      skills: ["Python", "PyTorch"],
    },
    {
      category: "Deep Learning, NLP & Computer Vision",
      name: "English-to-Urdu Neural Machine Translation",
      description:
        "An English-to-Urdu translation model built on an LSTM-based sequence-to-sequence encoder-decoder architecture, then re-implemented with the from-scratch Transformer to compare results and behaviour against the LSTM baseline.",
      skills: ["Python", "PyTorch", "LSTM", "Transformers"],
    },
    {
      category: "Deep Learning, NLP & Computer Vision",
      name: "Image Captioning (CNN + LSTM + Attention)",
      description:
        "An image captioning pipeline pairing CNN-based image feature extraction with an LSTM decoder and an attention mechanism to generate natural-language captions.",
      skills: ["Python", "PyTorch", "CNN", "LSTM"],
    },
    {
      category: "Deep Learning, NLP & Computer Vision",
      name: "Handwritten Digit & Character Recognition",
      description:
        "CNN classifiers trained on MNIST and EMNIST to recognise handwritten digits and characters, then extended into a small handwritten equation recogniser.",
      skills: ["Python", "PyTorch", "CNN"],
    },
    {
      category: "Deep Learning, NLP & Computer Vision",
      name: "Real-Time Theft Detection System",
      description:
        "A real-time object detection system using YOLO to flag theft-related activity from live video — a scaled-down personal implementation inspired by large-scale public safety surveillance systems such as Safe City Lahore.",
      skills: ["Python", "PyTorch", "YOLO", "OpenCV"],
    },
    {
      category: "Deep Learning, NLP & Computer Vision",
      name: "Urdu OCR",
      description:
        "In progress: an OCR system for Urdu script, tackling the challenges of cursive and connected character recognition.",
      skills: ["Python", "PyTorch"],
    },
    {
      category: "Classical Machine Learning",
      name: "Synthetic Data Enhancement Platform",
      description:
        "An ML platform that evaluates dataset quality and quantifies the impact of synthetic data generation on model performance. Implements anomaly detection, skewness evaluation, and automated preprocessing workflows — with measurable accuracy improvements demonstrated across regression and classification benchmarks.",
      skills: ["Python", "SDV", "Pandas", "Scikit-learn", "NumPy"],
    },
    {
      category: "Classical Machine Learning",
      name: "Stock Market Movement Predictor",
      description:
        "Engineered features — previous returns, volume, moving averages, RSI, volatility — to predict next-day stock price direction, training and evaluating Random Forest, XGBoost, and Logistic Regression classifiers. Evaluated carefully given how difficult financial markets are to predict reliably; not presented as a production trading system.",
      skills: ["Python", "Scikit-learn", "XGBoost"],
    },
    {
      category: "Classical Machine Learning",
      name: "Spam Email/SMS Classifier",
      description:
        "A text classification system that flags spam messages using TF-IDF vectorization with Naive Bayes, Logistic Regression, and SVM classifiers.",
      skills: ["Python", "Scikit-learn", "NLP"],
    },
    {
      category: "Classical Machine Learning",
      name: "Cricket Win/Loss Predictor",
      description:
        "A machine learning classifier that predicts cricket match outcomes using k-Nearest Neighbors (kNN). Managed the full ML pipeline — data preprocessing, feature engineering, model training, and performance evaluation.",
      skills: ["Python", "Scikit-learn"],
    },
    {
      category: "Software Engineering",
      name: "Quora Clone",
      description:
        "A full-stack Q&A web application with complete CRUD operations for post creation, editing, and deletion. Built server-side routing and database persistence with Express.js and MySQL, delivering an end-to-end full-stack implementation.",
      skills: ["Node.js", "Express.js", "MySQL", "HTML", "CSS", "JavaScript"],
    },
    {
      category: "Software Engineering",
      name: "Khata App",
      description:
        "A command-line expense tracker with persistent record storage via file I/O. Designed to simulate real-world financial tracking workflows with session-persistent data management and an intuitive CLI interface.",
      skills: ["C++"],
    },
    {
      category: "Software Engineering",
      name: "Personality Analyser",
      description:
        "An interactive CLI tool that analyses user responses across multiple dimensions to determine personality type. Built with OOP principles and C++ STL, showcasing clean software design and structured user interaction.",
      skills: ["C++", "STL"],
    },
  ],
  experience: [
    {
      company: "Zindagi Prize — FAST NUCES Peshawar",
      title: "Team Fintech Lead",
      dateRange: "2024 – Present",
      bullets: [
        "Led the fintech vertical of the Zindagi Prize initiative, coordinating team efforts on fintech-focused student projects.",
        "Managed project planning, team communication, and deliverables across a student-led fintech team.",
      ],
    },
    {
      company: "Google Developer Groups on Campus (GDGoC)",
      title: "General Member",
      dateRange: "2024 – Present",
      bullets: [
        "Participated in developer workshops, tech talks, and community events at FAST NUCES Peshawar.",
        "Engaged with the campus developer community to stay current with industry best practices and emerging technologies.",
      ],
    },
    {
      company: "FPSC — FAST Problem Solving Competition",
      title: "Participant",
      dateRange: "2024",
      bullets: [
        "Competed in university-level programming contest applying algorithmic problem-solving and data structure knowledge under competitive conditions.",
      ],
    },
    {
      company: "2nd International Symposium on AI & Quantum Computing",
      title: "Attendee — GIK Institute",
      dateRange: "Apr 2025",
      bullets: [
        "Attended international symposium exploring the nexus of artificial intelligence and quantum computing.",
      ],
    },
  ],
  education: [
    {
      school: "FAST National University of Computer and Emerging Sciences (NUCES)",
      degree: "B.S. Computer Science (Minor: Artificial Intelligence)",
      dateRange: "Sep 2024 – May 2028",
      achievements: [
        "CGPA: 3.23 / 4.00",
        "Relevant Coursework: Data Structures, OOP, Algorithms Analysis, Database Management, Artificial Intelligence, Machine Learning, Web Development, Operating Systems",
        "Location: Peshawar, Pakistan",
      ],
    },
  ],
  certifications: [
    {
      name: "AI Python for Beginners",
      issuer: "DeepLearning.AI (Coursera)",
      date: "Jul 2025",
    },
    {
      name: "AI For Everyone",
      issuer: "DeepLearning.AI (Coursera)",
      date: "Jan 2025",
    },
    {
      name: "Frontend Web Development Bootcamp",
      issuer: "MLSA FAST NUCES Peshawar",
      date: "Dec 2024",
    },
    {
      name: "C++ Fundamentals, OOP & Data Structures",
      issuer: "Professional Development",
      date: "2024",
    },
    {
      name: "Prompt Engineering & Linux CLI Proficiency",
      issuer: "Professional Development",
      date: "2024",
    },
  ],
};
