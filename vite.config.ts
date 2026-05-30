import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
// Detect repository name for GitHub Pages deployment
const isGitHubActions = !!process.env.GITHUB_ACTIONS;
const repoName = process.env.GITHUB_REPOSITORY ? process.env.GITHUB_REPOSITORY.split('/')[1] : '';
const base = isGitHubActions && repoName && repoName !== 'Ningana-Gouda.github.io' 
  ? `/${repoName}/` 
  : '/';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base,
})

