import { defineConfig, minimal2023Preset } from '@vite-pwa/assets-generator/config'

export default defineConfig({
  preset: {
    ...minimal2023Preset,
    // Fondo del color de la marca para los iconos con relleno (maskable/apple)
    maskable: { ...minimal2023Preset.maskable, resizeOptions: { background: '#1f6f78' } },
    apple: { ...minimal2023Preset.apple, resizeOptions: { background: '#1f6f78' } },
  },
  images: ['public/favicon.svg'],
})
