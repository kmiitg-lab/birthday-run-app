import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  // IMPORTANT: You must replace '<YOUR_REPOSITORY_NAME>' with the name of your GitHub repository.
  // For example, if your repo URL is https://github.com/user/my-cool-app,
  // the base should be '/my-cool-app/'.
  base: '/birthday-run-app/',
  plugins: [react()],
});
