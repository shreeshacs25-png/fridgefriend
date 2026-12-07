import type { Config } from "tailwindcss";
export default { content: ["./app/**/*.{js,ts,jsx,tsx}"], theme: { extend: { colors: { leaf: { 50: "#f1f7e9", 100: "#e3efd2", 500: "#68834d", 600: "#526b3b", 800: "#34442c" }, ink: "#27332a", cream: "#faf9f5" }, boxShadow: { soft: "0 12px 34px rgba(39,51,42,.07)" } } }, plugins: [] } satisfies Config;
