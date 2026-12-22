import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/assignment-07-auth-task-manager/',
  plugins: [react()],
});
