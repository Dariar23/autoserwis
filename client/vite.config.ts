import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Zapytania /api/* idą do serwera Express (port 4000) – dzięki temu nie ma problemu z CORS w trakcie developmentu.
export default defineConfig({
  plugins: [react()],
  server: { port: 5173, proxy: { "/api": "http://localhost:4000" } },
});
