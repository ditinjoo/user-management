// tailwind.config.js
module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}', // paths që përdor ti
  ],
  theme: {
    extend: {},
  },
  plugins: [
    require('daisyui'), // ✅ korrekt
  ],
  daisyui: {
    themes: ["light", "dark"], // opsionale
  },
};
