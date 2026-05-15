# My Portfolio

A modern, responsive portfolio website built with Next.js and Tailwind CSS, featuring a unique grocery/supermarket theme that showcases my work and skills.

## Features

- **Responsive Design** - Fully optimized for desktop, tablet, and mobile devices
- **Interactive UI** - Smooth animations and transitions using Framer Motion
- **Grocery Theme** - Creative design inspired by supermarket elements
- **Dark/Light Aesthetic** - Clean black and white with green accents
- **Fast Performance** - Built on Next.js for optimal speed and SEO

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** Lucide React

## Getting Started

### Prerequisites

- Node.js 18.x or later
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/tusharchoudhary21/portfolio.git

# Navigate to project directory
cd portfolio

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the portfolio.

### Build for Production

```bash
npm run build
```

## Project Structure

```
portfolio/
├── public/             # Static assets
│   ├── resume.pdf      # Resume file
│   └── profile-placeholder.jpg
├── src/
│   ├── app/           # Next.js app router
│   ├── components/    # React components
│   │   └── sections/  # Page sections
│   ├── data/          # Data files
│   └── styles/        # Global styles
├── tailwind.config.ts # Tailwind configuration
└── package.json
```

## Sections

- **Hero** - Introduction with tech stack visualization
- **About** - Personal information and skills
- **Skills** - Technical expertise
- **Projects** - Portfolio of work
- **Experience** - Work history
- **Resume** - Downloadable resume
- **Contact** - Get in touch

## Customization

Edit `src/data/personalInfo.ts` to customize:
- Name and title
- About description
- Contact information
- Social links

## License

MIT License

---