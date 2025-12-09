# 🎨 Minimalist Portfolio Website

[![React](https://img.shields.io/badge/React-19.2.0-61DAFB?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-7.2.4-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)

A modern, clean, and minimalist personal portfolio website built with React, TypeScript, and Vite. Featuring smooth animations, responsive design, and an interactive mini-game to engage visitors.

![Portfolio Preview](https://via.placeholder.com/800x400?text=Portfolio+Preview)

---

## ✨ Features

- 🎯 **Minimalist Design** — Clean aesthetics with carefully chosen typography and spacing
- 📱 **Fully Responsive** — Seamlessly adapts to all screen sizes and devices
- ⚡ **Lightning Fast** — Powered by Vite for instant hot module replacement
- 🎮 **Interactive Mini-Game** — Engage visitors with a fun built-in game
- 🔄 **Smooth Animations** — Subtle transitions and effects for a polished feel
- 🎨 **Modern Typography** — Uses Inter and Space Grotesk fonts for excellent readability
- 💡 **SEO Optimized** — Proper meta tags and semantic HTML structure

---

## 📁 Project Structure

```
cyberpunk-portfolio/
├── public/                    # Static assets
├── src/
│   ├── assets/               # Images and media files
│   ├── components/           # React components
│   │   ├── About.tsx         # About section
│   │   ├── Contact.tsx       # Contact form section
│   │   ├── Hero.tsx          # Hero/landing section
│   │   ├── MiniGame.tsx      # Interactive game component
│   │   ├── Projects.tsx      # Portfolio projects showcase
│   │   └── Skills.tsx        # Skills & expertise section
│   ├── App.tsx               # Main application component
│   ├── index.css             # Global styles and design system
│   └── main.tsx              # Application entry point
├── index.html                # HTML entry point
├── package.json              # Dependencies and scripts
├── tsconfig.json             # TypeScript configuration
├── vite.config.ts            # Vite configuration
└── README.md                 # This file
```

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/cyberpunk-portfolio.git
   cd cyberpunk-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   
   Navigate to `http://localhost:5173` to view the website.

---

## 📜 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with HMR |
| `npm run build` | Build for production (TypeScript check + Vite build) |
| `npm run lint` | Run ESLint for code quality checks |
| `npm run preview` | Preview production build locally |

---

## 🎨 Design System

### Color Palette

| Color | Variable | Value |
|-------|----------|-------|
| Primary | `--primary` | `#0a0a0a` |
| Secondary | `--secondary` | `#1a1a1a` |
| Accent | `--accent` | `#3b82f6` |
| Background | `--bg-primary` | `#ffffff` |
| Text Primary | `--text-primary` | `#0a0a0a` |
| Text Secondary | `--text-secondary` | `#64748b` |

### Typography

- **Display Font**: Space Grotesk (headings)
- **Body Font**: Inter (paragraphs, UI elements)

---

## 🧩 Components Overview

### Hero
The landing section with a bold introduction and call-to-action buttons.

### About
Personal introduction section with professional background and interests.

### Projects
Showcase of portfolio projects with descriptions and technology stacks.

### Skills
Visual representation of technical skills with animated progress bars.

### MiniGame
An interactive game to engage visitors and add a unique touch to the portfolio.

### Contact
Contact form section for visitors to reach out.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **React 19** | UI component library |
| **TypeScript** | Type-safe JavaScript |
| **Vite** | Build tool & dev server |
| **ESLint** | Code linting |
| **CSS Variables** | Design tokens & theming |

---

## 📦 Deployment

### Build for Production

```bash
npm run build
```

The build output will be in the `dist/` directory.

### Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

1. Push your code to GitHub
2. Import the repository on Vercel
3. Vercel will auto-detect Vite and configure the build

### Deploy to Netlify

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start)

1. Push your code to GitHub
2. Connect repository on Netlify
3. Set build command: `npm run build`
4. Set publish directory: `dist`

---

## 🎯 Customization

### Updating Content

1. **Personal Info**: Edit text content in each component under `src/components/`
2. **Projects**: Modify the projects array in `Projects.tsx`
3. **Skills**: Update skill data in `Skills.tsx`
4. **Contact**: Customize the contact form in `Contact.tsx`

### Styling

- Global styles and CSS variables are in `src/index.css`
- Component-specific styles are typically inline or in the same file

---

## 🔮 Future Improvements

- [ ] Add dark/light mode toggle
- [ ] Implement blog section
- [ ] Add more mini-games
- [ ] Integrate with CMS (Contentful/Sanity)
- [ ] Add internationalization (i18n)
- [ ] Implement page transitions with Framer Motion

---

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/yourusername/cyberpunk-portfolio/issues).

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 👤 Author

**Your Name**

- Website: [yourwebsite.com](https://yourwebsite.com)
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [@yourlinkedin](https://linkedin.com/in/yourlinkedin)

---

<p align="center">
  Made with ❤️ using React + TypeScript + Vite
</p>
