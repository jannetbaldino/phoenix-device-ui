import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";

export default defineConfig({
  plugins: [react()],
  base: "./", // IMPORTANT for FiveM (relative asset paths)
  build: {
    outDir: path.resolve(__dirname, "../../../phoenixrp-phone/ui/dist"),
    emptyOutDir: true
  }
});
