import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwind from '@tailwindcss/vite';
import ssl from '@vitejs/plugin-basic-ssl';
const proxy = { '/api': 'http://127.0.0.1:8787' };
export default defineConfig({ plugins: [react(), tailwind(), ssl()], server: { host: true, proxy } });
