/**
 * ============================================
 * SKILLS CONFIGURATION
 * ============================================
 * Edit this file to update your skills.
 * Skills are organized by category for the supermarket aisle layout.
 */

export interface Skill {
  name: string;
  level: number; // 1-5 rating
  category: string;
}

export interface SkillCategory {
  name: string;
  icon: string;
  skills: Skill[];
}

// ==========================================
// HOW TO ADD/REMOVE SKILLS:
// ==========================================
// 1. Find the appropriate category (Backend, Frontend, etc.)
// 2. To ADD: Add a new object to the skills array: { name: "New Skill", level: 4, category: "category-name" }
// 3. To REMOVE: Simply remove the skill object from the array
// 4. The skills section automatically renders from this data
// 5. You can add new categories by adding a new SkillCategory object
// ==========================================

export const skillCategories: SkillCategory[] = [
  {
    name: "Languages",
    icon: "server",
    skills: [
      { name: "C#", level: 5, category: "languages" },
      { name: "C++", level: 4, category: "languages" },
      { name: "Python", level: 4, category: "languages" }
    ]
  },
  {
    name: "Databases",
    icon: "database",
    skills: [
      { name: "MySQL", level: 5, category: "databases" },
      { name: "Oracle", level: 4, category: "databases" }
    ]
  },
  {
    name: "Frameworks / Tools",
    icon: "wrench",
    skills: [
      { name: "NET Framework/MVC", level: 5, category: "framework" },
      { name: "Django", level: 4, category: "framework" },
      { name: "Cursor", level: 5, category: "framework" },
      { name: "Claude Code", level: 5, category: "framework" },
      { name: "n8n", level: 4, category: "framework" },
      { name: "Git", level: 5, category: "framework" },
      { name: "Linux", level: 4, category: "framework" }
    ]
  },
  {
    name: "Computer Fundamentals",
    icon: "brain",
    skills: [
      { name: "Data Structures", level: 5, category: "devops" },
      { name: "Algorithms", level: 4, category: "devops" },
      { name: "DBMS", level: 4, category: "devops" },
      { name: "SQL", level: 4, category: "devops" },
      { name: "OOPS", level: 5, category: "devops" }
    ]
  },
  {
    name: "Interpersonal skills",
    icon: "user",
    skills: [
      { name: "Teamwork", level: 5, category: "tools" },
      { name: "Problem-solving", level: 5, category: "tools" },
      { name: "Effective Communication", level: 5, category: "tools" },
      { name: "Client Facing", level: 5, category: "tools" }
    ]
  }
];

export default skillCategories;