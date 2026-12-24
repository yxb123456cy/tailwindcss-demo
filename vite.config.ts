import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import { compression } from "vite-plugin-compression2";
// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: "serve",
  },
  plugins: [
    vue(),
    tailwindcss(),
    compression({
      // 只预压缩文本类资源；jpg/png 本身已压缩，再 gzip 收益极小
      include: /\.(html|css|js|mjs|json|svg|txt|xml)$/i,
      threshold: 1024,
    }),
  ],
});