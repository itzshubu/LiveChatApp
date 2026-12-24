/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [
    require('daisyui'),
  ],
  // The app follows the device's light/dark setting.
  // Change colours here and every page picks them up.
  daisyui: {
    logs: false,
    darkTheme: "chatdark",
    themes: [
      {
        chatlight: {
          "color-scheme": "light",
          "primary": "#1d4ed8",
          "primary-content": "#ffffff",
          "accent": "#1d4ed8", // links and highlighted text
          "accent-content": "#ffffff",
          "neutral": "#1b2436",
          "neutral-content": "#f3f5f9",
          "base-100": "#ffffff",
          "base-200": "#f1f4f9",
          "base-300": "#dce2ec",
          "base-content": "#141b2b",
          "success": "#16a34a",
          "error": "#c81e1e",
          "error-content": "#ffffff",
        },
      },
      {
        chatdark: {
          "color-scheme": "dark",
          "primary": "#2f60e6",
          "primary-content": "#ffffff",
          "accent": "#9ab8ff",
          "accent-content": "#0e131c",
          "neutral": "#283040",
          "neutral-content": "#e6eaf2",
          "base-100": "#161c29",
          "base-200": "#0e131c",
          "base-300": "#2b3446",
          "base-content": "#e6eaf2",
          "success": "#22c55e",
          "error": "#ff8a8a",
          "error-content": "#0e131c",
        },
      },
    ],
  },
}
