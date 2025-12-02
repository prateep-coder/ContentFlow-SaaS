/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: "1.25rem",
    },
    extend: {
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
        ],
      },
      colors: {
        primary: {
          50: "#f6f5ff",
          100: "#ede7ff",
          200: "#d7ccff",
          300: "#bda8ff",
          400: "#9b77ff",
          500: "#7e4bff",
          600: "#6936e6",
          700: "#4f27b3",
          800: "#381b80",
          900: "#20114d",
        },
      },
      boxShadow: {
        card: "0 6px 18px rgba(15,23,42,0.06)",
      },
      keyframes: {
        blob: {
          "0%,100%": { transform: "translate(0,0) scale(1)" },
          "33%": { transform: "translate(30px,-50px) scale(1.05)" },
          "66%": { transform: "translate(-20px,20px) scale(0.95)" },
        },
        fadeIn: {
          "0%": { opacity: 0, transform: "translateY(6px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
      },
      animation: {
        blob: "blob 7s infinite",
        "fade-in": "fadeIn 320ms ease-out both",
      },
    },
  },
  plugins: [
    // removed @tailwindcss/forms & @tailwindcss/typography to avoid missing module error
  ],
};
