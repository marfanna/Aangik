import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

const root = dirname(fileURLToPath(import.meta.url))

// Pages: home, all projects, walkthroughs, about, contact
export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(root, 'index.html'),
        projects: resolve(root, 'projects.html'),
        about: resolve(root, 'about.html'),
        contact: resolve(root, 'contact.html'),
        walkthroughs: resolve(root, 'walkthroughs.html'),
      },
    },
  },
})
