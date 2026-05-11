import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: '/portfolio-react/',
  plugins: [
    tailwindcss(),
  ],
})