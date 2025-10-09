/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          // === ELECTRIC ENERGY PALETTE ===
          // Strategic color system for electrical services

          // PRIMARY: Royal Blue - Trust, Professionalism, Main Actions
          primary: '#2563EB',           // Royal Blue (Tailwind blue-600)
          'primary-dark': '#1E40AF',    // Deep Blue (blue-800) - hover states
          'primary-light': '#3B82F6',   // Bright Blue (blue-500) - backgrounds
          'primary-subtle': '#DBEAFE',  // Blue tint (blue-100) - badges/highlights

          // ACCENT: Royal Blue (same as primary for consistency)
          accent: '#2563EB',            // Royal Blue (matching primary)
          'accent-dark': '#1E40AF',     // Deep Blue (blue-800) - hover
          'accent-light': '#3B82F6',    // Bright Blue (blue-500) - glow effects
          'accent-subtle': '#DBEAFE',   // Blue tint (blue-100) - backgrounds

          // SUCCESS: Emerald Green - Safety, Certifications, Positive
          success: '#10B981',           // Emerald (emerald-500)
          'success-dark': '#059669',    // Dark Emerald (emerald-600) - hover
          'success-light': '#34D399',   // Light Emerald (emerald-400)
          'success-subtle': '#D1FAE5',  // Green tint (emerald-100)

          // WARNING: Amber - Secondary Actions, Attention, Warmth
          warning: '#F59E0B',           // Amber (amber-500)
          'warning-dark': '#D97706',    // Dark Amber (amber-600) - hover
          'warning-light': '#FBBF24',   // Light Amber (amber-400)
          'warning-subtle': '#FEF3C7',  // Amber tint (amber-100)

          // DANGER: Red - Emergency, Urgent Actions
          danger: '#EF4444',            // Red (red-500)
          'danger-dark': '#DC2626',     // Dark Red (red-600) - hover
          'danger-light': '#F87171',    // Light Red (red-400)
          'danger-subtle': '#FEE2E2',   // Red tint (red-100)

          // NEUTRAL: Surfaces & Text
          surface: '#F8FAFC',           // Cool gray with blue hint (slate-50)
          'surface-strong': '#E2E8F0',  // Slate-200
          card: '#FFFFFF',              // Pure white
          dark: '#0F172A',              // Deep slate (slate-900)
          text: '#0F172A',              // Deep slate for text
          'text-muted': '#475569',      // Slate-600 for secondary text

          // LEGACY SUPPORT (deprecated, mapped to new colors)
          blue: '#2563EB',              // Maps to primary
          green: '#10B981',             // Maps to success
          amber: '#F59E0B',             // Maps to warning
          yellow: '#F59E0B',            // Maps to warning
          gray: '#64748B',              // Slate-500
          'blue-light': '#3B82F6',      // Maps to primary-light
          'green-light': '#34D399',     // Maps to success-light
          'amber-light': '#FBBF24',     // Maps to warning-light
          'gray-light': '#94A3B8',      // Slate-400
        },
      },
    },
  },
  plugins: [],
};
