/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Custom Green Palette
        primary: {
          DEFAULT: "#2E7D32", // Deep forest green
          50: "#F0FDF4", // Background light
          100: "#DCFCE7",
          200: "#BBF7D0",
          300: "#86EFAC",
          400: "#4ADE80",
          500: "#2E7D32", // Primary
          600: "#16A34A",
          700: "#15803D",
          800: "#166534",
          900: "#14532D",
        },
        secondary: {
          DEFAULT: "#66BB6A", // Fresh medium green
          50: "#F0FDF4",
          100: "#DCFCE7",
          200: "#BBF7D0",
          300: "#86EFAC",
          400: "#4ADE80",
          500: "#66BB6A", // Secondary
          600: "#16A34A",
          700: "#15803D",
          800: "#166534",
          900: "#14532D",
        },
        button: {
          DEFAULT: "#43A047", // Vibrant action green
          hover: "#388E3C", // Slightly darker for hover
        },
        title: "#1B5E20", // Rich dark green for titles/headings
        body: "#374151", // Neutral gray-green tint for body text
        "bg-light": "#F0FDF4", // Subtle mint for section backgrounds
      },
    },
  },
  plugins: [],
};
