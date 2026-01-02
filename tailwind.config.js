/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./pages/**/*.{html,js}",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Primary Colors - Electric Cyan
        primary: {
          DEFAULT: "#00D4FF", // cyan-400
          50: "#E0F7FF",
          100: "#B3EDFF",
          200: "#80E3FF",
          300: "#4DD9FF",
          400: "#00D4FF",
          500: "#00B8E6",
          600: "#0099CC",
          700: "#007AB3",
          800: "#005C99",
          900: "#003D80",
        },
        // Secondary Colors - Deep Violet
        secondary: {
          DEFAULT: "#8B5CF6", // violet-500
          50: "#F5F3FF",
          100: "#EDE9FE",
          200: "#DDD6FE",
          300: "#C4B5FD",
          400: "#A78BFA",
          500: "#8B5CF6",
          600: "#7C3AED",
          700: "#6D28D9",
          800: "#5B21B6",
          900: "#4C1D95",
        },
        // Accent Colors - Neon Green
        accent: {
          DEFAULT: "#00FF88", // green-400
          50: "#E0FFF3",
          100: "#B3FFE0",
          200: "#80FFCC",
          300: "#4DFFB8",
          400: "#00FF88",
          500: "#00E67A",
          600: "#00CC6B",
          700: "#00B35D",
          800: "#00994E",
          900: "#008040",
        },
        // Background Colors
        background: "#0A0A0F", // slate-950
        surface: {
          DEFAULT: "#1A1B23", // slate-900
          elevated: "#24252E",
          hover: "#2E2F3A",
        },
        // Text Colors
        text: {
          primary: "#F8FAFC", // slate-50
          secondary: "#94A3B8", // slate-400
          tertiary: "#64748B", // slate-500
          disabled: "#475569", // slate-600
        },
        // Semantic Colors
        success: {
          DEFAULT: "#10B981", // green-500
          light: "#34D399", // green-400
          dark: "#059669", // green-600
        },
        warning: {
          DEFAULT: "#F59E0B", // amber-500
          light: "#FBBF24", // amber-400
          dark: "#D97706", // amber-600
        },
        error: {
          DEFAULT: "#EF4444", // red-500
          light: "#F87171", // red-400
          dark: "#DC2626", // red-600
        },
        // Border Colors
        border: {
          DEFAULT: "rgba(148, 163, 184, 0.1)", // slate-400 with opacity
          hover: "rgba(148, 163, 184, 0.2)",
          focus: "rgba(0, 212, 255, 0.5)", // primary with opacity
        },
      },
      fontFamily: {
        headline: ["JetBrains Mono", "monospace"],
        body: ["Inter", "sans-serif"],
        cta: ["Orbitron", "sans-serif"],
        accent: ["Fira Code", "monospace"],
      },
      fontSize: {
        xs: ["0.75rem", { lineHeight: "1rem" }],
        sm: ["0.875rem", { lineHeight: "1.25rem" }],
        base: ["1rem", { lineHeight: "1.75rem" }],
        lg: ["1.125rem", { lineHeight: "1.75rem" }],
        xl: ["1.25rem", { lineHeight: "1.75rem" }],
        "2xl": ["1.5rem", { lineHeight: "2rem" }],
        "3xl": ["1.875rem", { lineHeight: "2.25rem" }],
        "4xl": ["2.25rem", { lineHeight: "2.5rem" }],
        "5xl": ["3rem", { lineHeight: "1.16" }],
        "6xl": ["3.75rem", { lineHeight: "1.16" }],
        "7xl": ["4.5rem", { lineHeight: "1.16" }],
        "8xl": ["6rem", { lineHeight: "1.16" }],
        "9xl": ["8rem", { lineHeight: "1.16" }],
      },
      spacing: {
        xs: "0.25rem",
        sm: "0.5rem",
        md: "1rem",
        lg: "1.5rem",
        xl: "2rem",
        "2xl": "3rem",
        "3xl": "4rem",
      },
      borderRadius: {
        sm: "0.25rem",
        DEFAULT: "0.5rem",
        md: "0.5rem",
        lg: "0.75rem",
        xl: "1rem",
        "2xl": "1.5rem",
        full: "9999px",
      },
      boxShadow: {
        "glow-primary": "0 0 20px rgba(0, 212, 255, 0.15)",
        "glow-primary-lg": "0 0 30px rgba(0, 212, 255, 0.25)",
        "glow-secondary": "0 0 20px rgba(139, 92, 246, 0.15)",
        "glow-secondary-lg": "0 0 30px rgba(139, 92, 246, 0.25)",
        "glow-accent": "0 0 20px rgba(0, 255, 136, 0.15)",
        "glow-accent-lg": "0 0 30px rgba(0, 255, 136, 0.25)",
        dark: "0 10px 40px rgba(0, 0, 0, 0.5)",
      },
      transitionDuration: {
        fast: "150ms",
        base: "300ms",
        slow: "500ms",
      },
      transitionTimingFunction: {
        "ease-out": "cubic-bezier(0, 0, 0.2, 1)",
      },
      zIndex: {
        base: "0",
        dropdown: "1000",
        sticky: "1100",
        fixed: "1200",
        "modal-backdrop": "1300",
        modal: "1400",
        popover: "1500",
        tooltip: "1600",
      },
      animation: {
        "fade-in": "fadeIn 0.7s ease-out forwards",
        "slide-in-left": "slideInLeft 0.7s ease-out forwards",
        "slide-in-right": "slideInRight 0.7s ease-out forwards",
        "slide-up": "slideUp 0.7s ease-out forwards",
        pulse: "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        glow: "glow 2s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(2rem)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideInLeft: {
          "0%": { opacity: "0", transform: "translateX(-2rem)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        slideInRight: {
          "0%": { opacity: "0", transform: "translateX(2rem)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(2rem)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        glow: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(0, 212, 255, 0.15)" },
          "50%": { boxShadow: "0 0 40px rgba(0, 212, 255, 0.3)" },
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "grid-pattern": "linear-gradient(rgba(148, 163, 184, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(148, 163, 184, 0.05) 1px, transparent 1px)",
      },
      backgroundSize: {
        "grid-pattern": "50px 50px",
      },
    },
  },
  plugins: [],
};