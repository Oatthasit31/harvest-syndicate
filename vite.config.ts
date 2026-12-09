import { defineConfig } from "vite";
import preact from "@preact/preset-vite";

export default defineConfig({
  root: "src/client",
  publicDir: "../../public", // runtime assets อยู่ที่ public/game/ (ดู README ในโฟลเดอร์)
  plugins: [preact()],
  build: { outDir: "../../dist/client", emptyOutDir: true },
  server: { proxy: { "/api": "http://localhost:2567" } },
});
