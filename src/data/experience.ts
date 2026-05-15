/**
 * ============================================
 * EXPERIENCE CONFIGURATION
 * ============================================
 * Edit this file to update your work experience.
 * Each entry appears as a receipt in the checkout timeline.
 */

export interface Experience {
  id: string;
  company: string;
  role: string;
  duration: string;
  location: string;
  current: boolean;
  achievements: string[];
  technologies: string[];
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  duration: string;
  grade: string;
  description?: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  url?: string;
}

// ==========================================
// HOW TO EDIT EXPERIENCE:
// ==========================================
// 1. To ADD new experience: Add a new Experience object to the experiences array
// 2. To REMOVE experience: Simply remove the object from the array
// 3. To mark current job: set "current: true"
// 4. Update achievements with bullet points
// 5. List technologies used in each role
// 6. Edit education and certifications in their respective arrays
// ==========================================

export const experiences: Experience[] = [
  {
    id: "1",
    company: "Coupa Software",
    role: "Software Engineer",
    duration: "Dec 2024 - Present",
    location: "Pune, India",
    current: true,
    achievements: [
      "Implemented the application’s first AI-powered feature to generate executive-ready assessment summaries, improving reporting efficiency and decision-making readiness",
      "Implemented a logging optimization overhaul, reducing ingestion volume and saving $7,500/month",
      "Built a POC to replace BizTalk workflows with n8n, projected $30K/year savings and reduced onboarding time from 1 week → 1 day",
      "Designed and implemented 9 scalable REST API endpoints across 4 sprints within a legacy .NET Framework monolithic system, improving performance",
      "Led the migration of a critical third-party integration to V2 REST APIs",
      "Handling the responsibility of Technical Program Manager for various AI initiatives",
      "Mentored junior developers and conducted code reviews"
    ],
    technologies: ["C#", ".NET Framework/MVC", "SQL", "REST APIs", "Git", "n8n", "Claude", "Cursor"]
  },
  {
    id: "2",
    company: "Perceptiviti Data Solutions",
    role: "Software Engineer Intern to Software Engineer",
    duration: "Jan 2024 - Nov 2024",
    location: "Gurugram, India",
    current: false,
    achievements: [
      "Designed and implemented backend components for a pre-authorization claims-processing platform, enhancing automation and contributing to a 20% improvement in data coverage across diverse datasets",
      "Created Python-based automation scripts and ETL pipelines that eliminated manual rule-processing steps, reduced repetitive operational workloads, and improved the reliability of downstream data flows.",
      "Collaborated with cross-functional teams during client onboarding cycles, assisting with requirement discovery, supporting pilot deployments, and resolving integration issues.",
      "Implemented authentication and authorization systems"
    ],
    technologies: ["Python", "Django", "REST APIs", "MySQL", "Database Management"]
  }
];

export const educations: Education[] = [
  {
    id: "1",
    institution: "J.C. Bose University of Science and Technology, YMCA",
    degree: "Bachelor of Technology",
    field: "Computer Engineering",
    duration: "2020 - 2024",
    grade: "8.38 CGPA",
    description: "Specialized in algorithms, data structures, and software engineering"
  }
];

export const certifications: Certification[] = [
  {
    id: "1",
    name: "Python Data Structures & Algorithms",
    issuer: "Udemy",
    date: "2023"
  },
  {
    id: "2",
    name: "MySQL Database Administration",
    issuer: "Udemy",
    date: "2022"
  },
  {
    id: "3",
    name: "AWS Cloud Practitioner",
    issuer: "Amazon Web Services",
    date: "2023"
  }
];

export default experiences;