# 📰 NewsPort

NewsPort is a modern, premium web application that delivers the latest top headlines, breaking news, and in-depth stories across various categories like Technology, Sports, World Events, Entertainment, and more. 

It features a sleek, dark-mode editorial aesthetic with smooth animations, optimized performance, and a completely responsive design.

---

## ✨ Features

- **Dark-Mode Editorial Aesthetic**: Deep navy and charcoal backgrounds accented with vibrant teal and cyan highlights.
- **Glass-Morphism Details**: Sleek frosted glass (`backdrop-filter`) application on sticky navigation and news cards.
- **Fluid Animations**: Smooth stagger entrances, gentle hover lifts, and zero-jank collapsing sticky headers powered by `motion/react`.
- **Skeleton Shimmer Loading**: Ensures zero layout shifts (CLS) when fetching data.
- **Live Location & Time**: Automatically fetches and cleanly displays your current city/time right in the header.
- **Smart News Fetching**: Integrated with NewsAPI to pull dynamic, live top headlines and specialized category streams. Handles dead links securely and efficiently.
- **Optimized Typography**: Dual-font pairing utilizing `Playfair Display` for bold headlines and `Inter` for highly legible body copy.

---

## 🛠️ Technology Stack

- **Framework**: [React 19](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Routing**: `react-router-dom`
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) + Custom CSS (`main.css`) design tokens
- **Animations**: [Motion for React](https://motion.dev/) (formerly framer-motion)
- **Data Fetching**: `axios` + [NewsAPI](https://newsapi.org/)
- **Icons**: SVG & Emoji standard

---

## 🚀 Getting Started

### Prerequisites
Make sure you have Node.js (v18 or higher) installed.

### 1. Clone & Install
```bash
git clone <repository-url>
cd NewsPort
npm install
```

### 2. Environment Variables
To fetch live news, this app requires a free API key from [NewsAPI.org](https://newsapi.org/).
1. Get a free API Key.
2. Create a `.env` file in the root directory.
3. Add the following line to the `.env` file:
```env
VITE_NEWSAPI_KEY=your_api_key_here
```
*(Note: NewsAPI's free "Developer" tier only works reliably when running on `localhost`.)*

### 3. Run the Development Server
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:5173`.

---

## 🏗️ Building for Production

If you plan to deploy the app, run the build command to generate a highly optimized bundle.

```bash
npm run build
npm run preview
```
*(Note: For a live public production deployment, you'll need a paid NewsAPI key or an alternative free API like GNews or MediaStack, due to NewsAPI's localhost-only restriction on free plans).*

---

## 🎨 Design System

All custom CSS variables and skeleton-loading keyframes are exposed in `src/main.css`. It acts as the backbone for the app's UI configuration, combining standard Tailwind utility classes with targeted CSS variables for seamless theming and gradient text management.
