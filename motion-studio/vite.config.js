import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

const root = dirname(fileURLToPath(import.meta.url))

// Two pages: the main site and the 3D walkthroughs page
export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(root, 'index.html'),
        projects: resolve(root, 'projects.html'),
        walkthroughs: resolve(root, 'walkthroughs.html'),
      },
    },
  },
})
