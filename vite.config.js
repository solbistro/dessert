import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // 若要部署到 GitHub Pages 子路徑，把 base 改成 "/你的repo名稱/"
  base: "./",
});
