/**
 * ============================================
 * PROJECTS CONFIGURATION
 * ============================================
 * Edit this file to update your featured projects.
 * Each project appears as a product card on the Featured Picks shelf.
 */

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  techStack: string[];
  githubUrl: string;
  demoUrl: string;
  featured: boolean;
  image: string;
}

export interface ProjectTag {
  label: string;
  color: string;
}

// ==========================================
// HOW TO ADD/REMOVE PROJECTS:
// ==========================================
// 1. To ADD a new project: Add a new Project object to the projects array
// 2. To REMOVE a project: Simply remove the object from the array
// 3. Set "featured: true" for projects to show in Featured section
// 4. Update techStack with technologies used
// 5. Project cards automatically render with hover animations
// ==========================================

export const projects: Project[] = [
  {
    id: "1",
    title: "Diabetes Predictor",
    description: "Intelligent system using Machine Learning to detect diabetes",
    longDescription: `Built a diabetes prediction model using multiple ML algorithms (Logistic Regression, Decision Tree,
Random Forest, SVC), achieving up to 94.8% baseline accuracy after data preprocessing. Improved performance via hyperparameter tuning (Random Forest), 
reaching 99.0% test accuracy with an 80/20 train-test split.`,
    techStack: ["Python", "Machine Learning"],
    githubUrl: "https://github.com/tusharchoudhary21/diabetes-predictor",
    demoUrl: "",
    featured: true,
    image: "/project-placeholder.jpg"
  },
  {
    id: "2",
    title: "News Bot",
    description: "Bot that provides user with latest news as per request on Telegram platform",
    longDescription: `Developed a Telegram-based news bot that delivers real-time news updates based on user queries and preferences.
Integrated Google Dialogflow API for natural language understanding to interpret user requests intelligently.
Utilized the GNews API to fetch and deliver relevant and up-to-date news articles dynamically.
Designed an interactive conversational workflow to provide a seamless and user-friendly experience on Telegram`,
    techStack: ["Python", "Flask", "API Integration"],
    githubUrl: "https://github.com/tusharchoudhary21/Telegram-News-Bot",
    demoUrl: "",
    featured: true,
    image: "/project-placeholder.jpg"
  }
];

export const featuredProjects = projects.filter(p => p.featured);

export default projects;