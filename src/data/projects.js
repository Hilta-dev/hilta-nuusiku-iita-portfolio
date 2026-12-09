// UPDATE PROJECT CONTENT HERE as projects evolve.
// Keep status and feature claims accurate to what has actually been built.

export const projects = [
  {
    id: "codesentry",
    featured: true,
    status: "Completed / Submitted",
    eyebrow: "IBM TechXchange Dev Day 2026 • Hackathon",
    title: "CodeSentry",
    description:
      "An AI-assisted developer tool designed to review code and database-related code and identify potential security risks, problematic queries, and other code-quality concerns.",
    problem:
      "CodeSentry explores how AI assistance can help developers spot potential issues during code review, especially around security, queries, and code quality.",
    features: [
      "AI-assisted code review",
      "Identification of potential security risks",
      "Database/query-focused review",
      "Code-quality feedback"
    ],
    technologies: ["Java", "AI Integration", "REST API", "GitHub", "IBM Bob"],
    contribution:
      "Hackathon project developed as part of the IBM TechXchange Dev Day 2026 experience.",
    github: "https://github.com/Hilta-dev/codesentry-hackathon",
    demo: "",
    demoLabel: "Demo / project link"
  },
  {
    id: "structura",
    featured: true,
    status: "In Progress",
    eyebrow: "SLAY HACKS 2026 • Hackathon",
    title: "STRUCTURA",
    description:
      "A browser based 3D playground where students watch linked lists, stacks and queues run step by step, then learn with an AI tutor that knows exactly what is on screen.",
    problem:
      "Data structures are hard to picture from pseudocode on paper. STRUCTURA makes each step visible so students can see what every line of pseudocode does to memory.",
    features: [
      "3D step by step animations for linked lists, stacks and queues",
      "Pseudocode view with large step explanations and memory tables",
      "Luna, an AI tutor chat that understands the current step",
      "Practice page with multiple choice questions, retries and topic scores"
    ],
    technologies: [
      "TypeScript",
      "React",
      "React Three Fiber",
      "Zustand",
      "Tailwind CSS",
      "Vitest",
      "Vercel"
    ],
    contribution:
      "Planned and built the project, including the data structure engines, 3D scenes, AI tutor integration and automated tests.",
    github: "https://github.com/Hilta-dev/structura",
    demo: "https://structura-eight-red.vercel.app",
    demoLabel: "Live demo"
  },
  {
    id: "nawa",
    featured: true,
    status: "Live",
    eyebrow: "Meta Global AI Developer Hackathon 2026",
    title: "Nawa",
    description:
      "A voice first assistant for small traders in Namibia. Traders speak a sale into their phone and Nawa turns it into records for sales, stock and customer debts.",
    problem:
      "Many small traders keep records in their heads or in notebooks. Nawa lets them manage their business by speaking, without typing long forms.",
    features: [
      "Voice recording with live transcription and a typed fallback",
      "AI turns speech into an editable sale review before saving",
      "Stock page and receipts",
      "Customer debt tracking with WhatsApp, SMS and call reminders"
    ],
    technologies: ["React", "Node.js", "Express", "Supabase", "Meta AI models", "Render"],
    contribution:
      "Submitted to the Meta Global AI Developer Hackathon and deployed it online.",
    github: "https://github.com/Hilta-dev/nawaflow",
    demo: "https://nawa-9y6c.onrender.com",
    demoLabel: "Live demo"
  },
  {
    id: "food-delivery",
    featured: false,
    status: "Completed",
    eyebrow: "DSA612S • Group coursework",
    title: "Food Delivery Platform",
    description:
      "A distributed food delivery system built as microservices that communicate through REST APIs and Kafka events, running together with Docker Compose.",
    problem:
      "Coursework project exploring how independent services work together in a distributed system.",
    features: [
      "Customer, restaurant, order, payment, delivery, notification and admin services",
      "Kafka topics for events between services",
      "Simulated payments",
      "Terminal menu client that calls the services"
    ],
    technologies: ["Ballerina", "Apache Kafka", "MongoDB", "Docker"],
    contribution: "Group project. I built the order service.",
    github: "https://github.com/Hilta-dev/food-delivery-platform",
    demo: "",
    demoLabel: "Demo / project link"
  },
  {
    id: "atm",
    featured: false,
    status: "In Progress",
    eyebrow: "Early-stage project",
    title: "ATM Simulator",
    description:
      "An early-stage Java project intended to become a Spring Boot ATM simulation/application. The current repository contains the initial main class and project setup.",
    problem:
      "The project is being developed as a practical way to build experience with Java, Spring Boot, backend application structure, and future transaction-oriented functionality.",
    features: [
      "ATM simulation/application — planned",
      "Spring Boot backend — planned",
      "Further application functionality — planned"
    ],
    technologies: ["Java", "Spring Boot"],
    contribution:
      "Currently building the project from its initial repository and main-class setup.",
    github: "https://github.com/Hilta-dev/atm-simulation",
    demo: "",
    demoLabel: "Demo / project link"
  }
];
