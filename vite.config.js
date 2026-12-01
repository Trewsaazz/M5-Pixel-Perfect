import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// Tailwind v4 se integra como plugin de Vite: no hay tailwind.config.js ni postcss.config.js.
// Toda la configuración del diseño vive en src/style.css (@import + @theme).
export default defineConfig({
  plugins: [tailwindcss()],
})
