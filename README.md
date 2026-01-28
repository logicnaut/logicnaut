# Portfolio High-Conversion Landing Page

A premium, high-conversion portfolio landing page built for professionals and digital agencies. Optimized for performance and bilingual interaction (English/Spanish).

## 🚀 Features
- **AIDA Framework**: Strategically designed to convert visitors.
- **Multilingual Support**: Real-time EN/ES toggle using React Context.
- **Modern Animations**: Powered by Framer Motion.
- **Dark Mode Design**: Premium #0B0F19 background with accent colors.
- **Responsive**: Mobile-first design using Tailwind CSS.
- **7 Success Stories**: Pre-configured case studies (Dental, Law, SaaS, etc.).

## 🛠️ Tech Stack
- React 18
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React

## 📋 Prerequisites
- Node.js (version 18.x or higher)
- npm or yarn

## ⚙️ Installation

1. Install dependencies:
    npm install

2. Start the development server:
    npm run dev

3. Open your browser at `http://localhost:5173` to view the application.

## 📁 Project Structure

src/
  components/  # UI Sections (Hero, Portfolio, etc.)
  context/     # Global state (LanguageSwitcher)
  locales/     # Translation files (EN/ES)
  App.jsx      # Main layout
  main.jsx     # Entry point
  index.css    # Tailwind & global styles

## 🔧 Configuration

To change content:
- Edit `src/locales/en.js` or `src/locales/es.js` for text updates.
- Tailwind settings can be customized in `tailwind.config.js`.

## 🤝 Troubleshooting

- **Fonts not loading**: Ensure you have an active internet connection as it pulls Montserrat from Google Fonts via `index.html`.
- **Icons missing**: Ensure `lucide-react` is installed correctly.
