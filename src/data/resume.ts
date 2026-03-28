export const personalInfo = {
  name: "Natarajan Pillai",
  title: "Software Engineer",
  location: "Seattle, WA",
  phone: "(857) 313-0221",
  email: "natapillai.app@gmail.com",
  linkedin: "https://linkedin.com/in/natapillai",
  github: "https://github.com/natapillai",
  website: "https://natapillai.com",
  resumeUrl: "/Natarajan_Pillai_Resume.pdf",
  calendly: "https://calendly.com/natapillai/30min",
};

export const experience = [
  {
    id: "aws",
    company: "Amazon Web Services",
    team: "S3 Storage ShardStore",
    role: "Software Engineer",
    location: "Seattle, WA",
    startDate: "Dec 2024",
    endDate: "Jan 2026",
    summary:
      "Improved security, observability, and request-path correctness for AWS S3 ShardStore, a distributed storage system handling millions of requests per hour.",
    bullets: [
      "Led a Rust migration from long-lived IAM user credentials to hourly auto-rotating IAM role credentials across ShardStore AWS accounts, improving credential security and reducing exposure from static access keys.",
      "Migrated logging from a single shared global AWS account handling ~1.35M requests/hour to 20+ regionalized accounts handling 3.5K requests/hour each, reducing per-account load by 386x and saving 5 developer hours/month in log retrieval.",
      "Implemented shard-index validation across data request paths, verifying correct shard metadata during transfer and improving request integrity.",
      "Expanded automated unit and integration test coverage for critical production-path changes, catching regressions earlier in the pipeline and reducing production issues by ~60%.",
      "Developed a stress testing framework for data request paths, simulating concurrent request patterns to validate ShardStore reliability under realistic load.",
      "Built monitoring dashboards and automated canaries, reducing false alarms by 20% and improving early detection of production issues.",
    ],
    technologies: [
      "Rust",
      "AWS",
      "IAM",
      "S3",
      "Distributed Systems",
      "Monitoring",
    ],
  },
  {
    id: "bearbrown",
    company: "Bear Brown & Company",
    role: "Software Engineer",
    location: "Boston, MA",
    startDate: "Aug 2024",
    endDate: "Nov 2024",
    summary:
      "Architected and built the backend for a Kanban dashboard with modular design, authentication, and role-based access control.",
    bullets: [
      "Architected the backend for a Kanban dashboard, designing a modular Express.js system with JWT authentication and role-based access control (RBAC).",
      "Engineered secure REST APIs for project management workflows with business logic for task assignments, status updates, permissions, and error handling, reducing bugs by 35%.",
      "Deployed backend services on AWS EC2 with MongoDB for persistence, while validating scalability under high traffic through load testing.",
    ],
    technologies: [
      "Express.js",
      "Node.js",
      "JWT",
      "MongoDB",
      "AWS EC2",
      "REST APIs",
    ],
  },
  {
    id: "pannini",
    company: "Pannini",
    subtitle: "Digital Solutions Provider",
    role: "Software Developer",
    location: "Bangalore, India",
    startDate: "Aug 2020",
    endDate: "Feb 2021",
    summary:
      "Built automation tools and led cloud migration of legacy systems, improving processing efficiency and infrastructure reliability.",
    bullets: [
      "Developed a Python-based OCR tool using Tesseract, reducing applicant processing time from 10 minutes to 2 minutes and streamlining legal data workflows.",
      "Migrated legacy internal applications to AWS using EC2, RDS, and S3, modernizing infrastructure while improving scalability and reliability.",
    ],
    technologies: ["Python", "Tesseract", "AWS EC2", "AWS RDS", "AWS S3"],
  },
  {
    id: "exarcplus",
    company: "Exarcplus",
    subtitle: "Web & Mobile App Development Specialists",
    role: "Mobile Application Developer",
    location: "Bangalore, India",
    startDate: "Jun 2019",
    endDate: "Dec 2019",
    summary:
      "Built and shipped Java-based Android applications with real-time capabilities, serving 10,000+ users.",
    bullets: [
      "Built a Java-based Android event management platform with Firebase Cloud Messaging for real-time notifications, supporting 10,000+ users and improving event engagement by 25%.",
      "Developed modular Android shopping and food delivery apps, integrating backend APIs for product catalogs, order flows, and dynamic content, contributing to a 20% increase in client retention.",
    ],
    technologies: [
      "Java",
      "Android",
      "Firebase",
      "REST APIs",
    ],
  },
];

export const selectedWork = [
  {
    id: "peticure",
    title: "PetiCure",
    context: "Full-Stack Web Application — Personal Project",
    summary:
      "A full-stack pet adoption platform built with the MERN stack and Next.js, featuring secure authentication, email verification, profile personalization, and Stripe payments.",
    challenge:
      "Pet adoption platforms need secure user management, real-time state handling, and payment processing to support the full adoption workflow.",
    solution:
      "Built with Next.js and Express.js using JWT authentication, bcrypt encryption, secure routes, and Redux Toolkit for state management. Integrated Stripe API for payments and deployed as a PWA.",
    impact:
      "Delivered a complete adoption workflow with authentication, profile personalization, and payment integration.",
    stack: ["Next.js", "Express.js", "MongoDB", "JWT", "Redux Toolkit"],
    image: "/images/projects/peticure.png",
    liveUrl: "https://peticure.vercel.app",
    githubUrl: "https://github.com/natapillai/Peticure",
    featured: true,
  },
  {
    id: "infinotes",
    title: "Infinotes",
    context: "Full-Stack Web Application — Personal Project",
    summary:
      "A scalable note-taking platform built with Java Spring Boot and MVC architecture, with Spring Security for authentication and role-based access control.",
    challenge:
      "Needed a robust note-taking platform with proper authentication, role-based access, and efficient data handling using enterprise-grade Java tooling.",
    solution:
      "Built with Spring Boot using MVC architecture, Spring Security for authentication and RBAC, and Hibernate ORM with MySQL. Deployed on AWS with CI/CD.",
    impact:
      "Implemented DAO patterns with Hibernate ORM, leveraging AWS for deployment, storage, and CI/CD capabilities.",
    stack: ["Spring Boot", "Spring Security", "Hibernate", "MySQL", "AWS"],
    image: "/images/projects/infinotes.png",
    githubUrl: "https://github.com/natapillai/infinotes",
  },
  {
    id: "americas-roadmap",
    title: "America's Roadmap",
    context: "Algorithm & Optimization — Personal Project",
    summary:
      "Tackled the NP-hard Travelling Salesman Problem for 530 U.S. cities using the Christofides algorithm and multiple optimization techniques.",
    challenge:
      "Finding a near-optimal route through 530 U.S. cities is computationally intractable — brute force is impossible, so heuristics and metaheuristics are required.",
    solution:
      "Implemented the Christofides algorithm with random swapping, 2-opt local search, simulated annealing, and ant colony optimization for iterative refinement.",
    impact:
      "Achieved a 35% improvement over the initial tour value through combined optimization techniques.",
    stack: ["Java", "Java Swing", "Graph Algorithms"],
    image: "/images/projects/americas_roadmap.png",
    githubUrl: "https://github.com/natapillai/Americas-Roadmap",
  },
  {
    id: "chess",
    title: "Chess Engine",
    context: "Software Design — Personal Project",
    summary:
      "A chess backend designed with key software design patterns for flexibility, scalability, and undo/redo support.",
    challenge:
      "Chess logic requires flexible piece creation, interchangeable movement strategies, real-time state tracking, and move history management.",
    solution:
      "Applied Factory and Strategy patterns for piece creation and movement, Observer pattern for game state tracking, and Command pattern for undo/redo functionality.",
    impact:
      "Clean, extensible architecture using four core design patterns, which were Factory, Strategy, Observer, and Command.",
    stack: ["Java", "Design Patterns"],
    image: "/images/projects/chess.png",
    githubUrl: "https://github.com/Mehul-Natu/Chess",
  },
];

export const skills = {
  languages: {
    label: "Languages",
    items: ["Java", "Rust", "Python", "SQL", "JavaScript", "TypeScript", "C"],
  },
  backend: {
    label: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "Spring Boot",
      "REST APIs",
      "JWT",
      "RBAC",
    ],
  },
  frontend: {
    label: "Frontend",
    items: ["React.js", "Next.js", "HTML", "SASS"],
  },
  cloud: {
    label: "Cloud & Infrastructure",
    items: ["AWS EC2", "AWS S3", "AWS RDS"],
  },
  databases: {
    label: "Databases & ORM",
    items: ["MySQL", "MongoDB", "Hibernate"],
  },
  tools: {
    label: "Tools & Observability",
    items: [
      "Git",
      "Postman",
      "Kibana",
      "Jupyter",
      "Android Studio",
      "Firebase",
    ],
  },
};

export const education = [
  {
    school: "Northeastern University",
    location: "Boston, MA",
    degree: "Master of Science in Software Engineering Systems",
    graduationDate: "May 2024",
    logo: "/images/education/northeastern.png",
  },
  {
    school: "Vellore Institute of Technology",
    location: "Vellore, India",
    degree:
      "Bachelor of Technology in Electronics & Communication Engineering",
    graduationDate: "May 2019",
    logo: "/images/education/vit.png",
  },
];
