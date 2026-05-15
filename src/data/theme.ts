/**
 * ============================================
 * THEME CONFIGURATION
 * ============================================
 * Edit this file to customize the visual appearance.
 * All colors and design tokens are centralized here.
 */

export interface Theme {
  colors: {
    background: string;
    primary: string;
    fresh: string;
    accent: string;
    highlight: string;
    darkText: string;
    lightText: string;
    muted: string;
    border: string;
    card: string;
    cardHover: string;
  };
  fonts: {
    heading: string;
    body: string;
  };
  breakpoints: {
    sm: string;
    md: string;
    lg: string;
    xl: string;
  };
}

// ==========================================
// HOW TO CHANGE COLORS:
// ==========================================
// 1. Update any color value in the colors object
// 2. Colors are used throughout all components
// 3. The theme is exported and used in all sections
// ==========================================

export const theme: Theme = {
  colors: {
    background: "#FAFAF7",
    primary: "#2E7D32",
    fresh: "#A5D66F",
    accent: "#FF6B4A",
    highlight: "#F6C445",
    darkText: "#1C1C1C",
    lightText: "#6B7280",
    muted: "#9CA3AF",
    border: "#E5E7EB",
    card: "#FFFFFF",
    cardHover: "#F9FAFB"
  },
  fonts: {
    heading: "font-sans",
    body: "font-sans"
  },
  breakpoints: {
    sm: "640px",
    md: "768px",
    lg: "1024px",
    xl: "1280px"
  }
};

// Dark mode colors (optional)
export const darkTheme = {
  ...theme,
  colors: {
    ...theme.colors,
    background: "#0F0F0F",
    darkText: "#FFFFFF",
    lightText: "#D1D5DB",
    border: "#374151",
    card: "#1A1A1A",
    cardHover: "#262626"
  }
};

export default theme;