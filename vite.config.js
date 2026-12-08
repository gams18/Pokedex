import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
    base: '/Pokedex/',
    plugins: [
        react(),
        tailwindcss()
    ]
})