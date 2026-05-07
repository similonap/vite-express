import { defineConfig } from "vite";

export default defineConfig({
  build: {
    outDir: "public",
    rollupOptions: {
      treeshake: false,
      input: { main: "src/client/main.ts" },
      output: {
        entryFileNames: "js/[name].js",
        chunkFileNames: "js/[name].js",
        assetFileNames: "js/[name].[ext]",
      },
    },
  },
});
