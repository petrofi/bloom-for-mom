<div align="center">
  <h1>BloomForMom</h1>
  <p><strong>A beautifully crafted, zero-dependency interactive web experience for Mother's Day.</strong></p>

  [![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
  [![React](https://img.shields.io/badge/React-19.0.0-61dafb.svg?logo=react)](https://react.dev/)
  [![Vite](https://img.shields.io/badge/Vite-6.4.2-646cff.svg?logo=vite)](https://vitejs.dev/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-5.7.2-3178c6.svg?logo=typescript)](https://www.typescriptlang.org/)
  [![Made with Love](https://img.shields.io/badge/Made_with-%E2%9D%A4%EF%B8%8F-red.svg)](#)  
  <br />
  <img src="./public/preview.png" alt="BloomForMom Preview" width="600" />
</div>

## 📖 Overview

**BloomForMom** is an open-source, purely frontend web application designed to create personalized, interactive "digital flower" surprises. 

Built with modern React and Vite, the project relies entirely on **CSS Keyframes** for smooth 60fps animations and the native **Web Audio API** for synthesized melodies, completely eliminating the need for external asset dependencies, backend servers, or databases. State is managed deterministically via URL query parameters, allowing for seamless sharing and instant deployment on edge networks.

---

## ✨ Technical Highlights

* **Zero Backend / Stateless Architecture:** All personalization data (names, themes, messages) is serialized and safely encoded into the URL parameters.
* **Algorithmic Animations:** Flower blooming mechanics calculate petal angles dynamically. Particle systems (petals, hearts) are seeded deterministically to ensure consistent rendering without React state thrashing.
* **Native Web Audio API:** Generates a soft, comforting ambient melody using `AudioContext` oscillators, avoiding heavy `.mp3` file loading and bypassing browser autoplay restrictions elegantly through user interaction.
* **Performance Focused:** Built with pure CSS animations utilizing hardware-accelerated properties (`transform`, `opacity`). Supports `prefers-reduced-motion` for accessibility.
* **Modern Tooling:** React 19, Strict TypeScript, and Vite for lightning-fast HMR and optimized production builds.

---

## 🚀 Quick Start

To get a local copy up and running, follow these simple steps.

### Prerequisites

* Node.js (v18.0.0 or higher recommended)
* npm or yarn

### Installation

1. Clone the repository
   ```bash
   git clone https://github.com/petrofi/bloom-for-mom.git
   ```
2. Navigate into the directory
   ```bash
   cd bloom-for-mom
   ```
3. Install NPM packages
   ```bash
   npm install
   ```
4. Start the development server
   ```bash
   npm run dev
   ```

The application will be available at `http://localhost:5173`.

---

## 🚢 Deployment

Since this project is completely stateless and static, it can be deployed to any static hosting provider in seconds.

### Vercel (Recommended)
1. Push your code to GitHub.
2. Import the project in Vercel.
3. Vercel will automatically detect **Vite** and configure the build settings (`npm run build`, output: `dist`).

### Netlify
1. Connect your GitHub repository to Netlify.
2. Build command: `npm run build`
3. Publish directory: `dist`

### GitHub Pages
Update `vite.config.ts` to include your repository name as the base path:
```ts
export default defineConfig({
  plugins: [react()],
  base: '/bloom-for-mom/', 
});
```
Then build and push the `dist` folder to your `gh-pages` branch.

---

## 🛠️ Architecture & Structure

```text
src/
├── components/          # Reusable UI components
│   ├── FlowerBloom/     # Core SVG/CSS animation logic
│   ├── PetalField/      # Background particle engine
│   └── ShareCard/       # URL generation and clipboard API
├── routes/              # Application views
│   ├── BuilderPage/     # Configuration form & preview
│   └── SurprisePage/    # The interactive reveal experience
├── styles/              # Global CSS and Keyframes
├── utils/               
│   ├── audio.ts         # Synthesized Web Audio engine
│   ├── themes.ts        # CSS Variable injection and theme definitions
│   └── url.ts           # Search parameter serialization
```

---

## 🎨 Customization

### Adding a Custom Theme
Themes are defined as dictionaries in `src/utils/themes.ts`. You can easily add a new one:

```typescript
ocean: {
  id: 'ocean',
  name: 'Ocean Breeze',
  primary: '#4a90d9',
  secondary: '#d4e6f9',
  background: '#f5f9ff',
  accent: '#6bc5a0',
  emoji: '🌊',
}
```

---

## 🤝 Contributing

Contributions are what make the open source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

<div align="center">
  <br />
  <p><i>Crafted with ❤️ and Code.</i></p>
</div>
