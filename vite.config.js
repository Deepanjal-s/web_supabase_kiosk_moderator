import {defineConfig} from 'vite';

// The built site lives at https://pragament.github.io/web_supabase_kiosk_moderator/.
// npm run dev stays at http://localhost:5173/.
export default defineConfig(({command}) => ({
  base: command === 'build' ? '/web_supabase_kiosk_moderator/' : '/',
}));
