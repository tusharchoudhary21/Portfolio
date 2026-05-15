/**
 * ============================================
 * DATA INDEX
 * ============================================
 * Central export point for all data files.
 * Import data from here instead of individual files.
 */

export { personalInfo, type PersonalInfo, type SocialLink } from './personalInfo';
export { skillCategories, type Skill, type SkillCategory } from './skills';
export { projects, featuredProjects, type Project, type ProjectTag } from './projects';
export { experiences, educations, certifications, type Experience, type Education, type Certification } from './experience';
export { theme, darkTheme, type Theme } from './theme';