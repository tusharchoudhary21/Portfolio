/**
 * ============================================
 * PERSONAL INFORMATION CONFIGURATION
 * ============================================
 * Edit this file to update your personal details.
 * This is the central configuration for your portfolio.
 */

export interface PersonalInfo {
  name: string;
  title: string;
  tagline: string;
  about: string;
  email: string;
  phone: string;
  location: string;
  availability: string;
  resumePath: string;
  profileImage: string;
  socialLinks: SocialLink[];
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

// ==========================================
// HOW TO EDIT PERSONAL INFO:
// ==========================================
// 1. Update your name, title, and tagline
// 2. Update your about section with your bio
// 3. Update contact information (email, phone, location)
// 4. Update availability status
// 5. Place your resume.pdf in the public folder
// 6. Update social links with your profiles
// ==========================================

export const personalInfo: PersonalInfo = {
  name: "Tushar Choudhary",
  title: "Software Engineer",
  tagline: "Building scalable backend systems and intelligent automation solutions",
  about: `Software Engineer with experience building scalable backend systems, REST APIs, and automation solutions across SaaS and healthcare domains.
  Skilled in C#, .NET, Python, SQL, and system design, with a strong focus on backend development, API architecture, and performance optimization. 
  Currently working at Coupa Software, contributing to modernization initiatives, integration platforms, and cost-saving automation solutions.
  Passionate about scalable engineering, problem-solving, and AI-driven software development.`,
  email: "tusharchoudhary9400@gmail.com",
  phone: "+91 9588148778",
  location: "Pune, India",
  availability: "Open to Opportunities",
  resumePath: "/resume.pdf",
  profileImage: "/profile-placeholder.jpg",
  socialLinks: [
    {
      name: "GitHub",
      url: "https://github.com/tusharchoudhary21",
      icon: "github"
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/tushar-choudhary-160325202",
      icon: "linkedin"
    },
    {
      name: "Leetcode",
      url: "https://leetcode.com/u/tusharchoudhary0021/",
      icon: "leetcode"
    }
  ]
};

export default personalInfo;