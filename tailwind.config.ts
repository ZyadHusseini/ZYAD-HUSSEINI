import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      /*
       * Palette: Bordeaux x Cairo.
       *
       * Named for the two cities the work actually happens in. Ochre and
       * limestone for Cairo, garnet for Bordeaux, on a warm near-black rather
       * than the blue-slate everything defaults to.
       *
       * It replaces an indigo-to-cyan scheme on near-black, which is the single
       * most recognisable signature of a generated interface — and alongside it
       * a fifteen-hue rainbow across the project cards, where every card picked
       * a different part of the spectrum. Both are gone: two accents, one cool
       * counterpoint used only for research, and warm neutrals.
       *
       * Warmth is carried in the greys too. A warm accent on a cold grey reads
       * muddy, so the surfaces and text run slightly warm as well.
       */
      colors: {
        "bg-primary": "#0b0a09",
        "bg-secondary": "#15120f",

        // Accents. brand-ochre leads; brand-garnet is the counterweight.
        "brand-ochre": "#d99a4e",
        "brand-ochre-soft": "#e8b776",
        "brand-garnet": "#a8394f",
        "brand-garnet-soft": "#d4707f",
        "brand-clay": "#c4703e",
        "brand-gold": "#bb8b3c",
        // The one cool note, reserved for research and data so it means
        // something when it appears.
        "brand-indigo": "#7b9bc0",

        // Kept as aliases so nothing referencing the old names breaks.
        "accent-indigo": "#d99a4e",
        "accent-purple": "#d4707f",
        "accent-cyan": "#e8b776",
        "accent-emerald": "#bb8b3c",

        "text-primary": "#f7f2ec",
        "text-secondary": "#a79d92",
      },
      fontFamily: {
        // "… Variable" families come from the self-hosted @fontsource-variable
        // packages imported in main.tsx; the non-variable names are kept as a
        // fallback for anyone who already has the static fonts installed.
        sans: ["'Inter Variable'", "Inter", "system-ui", "-apple-system", "sans-serif"],
        mono: ["'JetBrains Mono Variable'", "'JetBrains Mono'", "ui-monospace", "monospace"],
      },
      keyframes: {
        // Exactly -50% because the logo list is rendered twice: the second copy
        // arrives where the first began, so the reset is invisible.
        marquee: {
          from: { transform: "translate3d(0, 0, 0)" },
          to: { transform: "translate3d(-50%, 0, 0)" },
        },
        "drift-a": {
          "0%, 100%": { transform: "translate3d(0, 0, 0)" },
          "50%": { transform: "translate3d(40px, -30px, 0)" },
        },
        "drift-b": {
          "0%, 100%": { transform: "translate3d(0, 0, 0)" },
          "50%": { transform: "translate3d(-50px, 40px, 0)" },
        },
        "drift-c": {
          "0%, 100%": { transform: "translate3d(0, 0, 0)" },
          "50%": { transform: "translate3d(30px, 50px, 0)" },
        },
        "pulse-dot": {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.4", transform: "scale(0.85)" },
        },
        sweep: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(200%)" },
        },
      },
      animation: {
        marquee: "marquee 45s linear infinite",
        "drift-a": "drift-a 12s ease-in-out infinite",
        "drift-b": "drift-b 15s ease-in-out infinite",
        "drift-c": "drift-c 10s ease-in-out infinite",
        "pulse-dot": "pulse-dot 2s ease-in-out infinite",
        sweep: "sweep 9s linear infinite",
      },
    },
  },
  plugins: [animate],
} satisfies Config;
