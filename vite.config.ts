import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import AutoImport from "unplugin-auto-import/vite";
import Components from "unplugin-vue-components/vite";
import { ElementPlusResolver } from "unplugin-vue-components/resolvers";
import { VantResolver } from "@vant/auto-import-resolver";
import { VitePWA } from "vite-plugin-pwa";
import path from "path";
// https://vitejs.dev/config/
export default defineConfig({
  // base: "https://dexshellweb.s3.eu-central-1.amazonaws.com/",
  // base: "https://s3.us-east-1.amazonaws.com/www.dexshell.org/", // pc
  build: {
    outDir: "dist",
    sourcemap: false,
    rollupOptions: {
      output: {
        entryFileNames: "assets/[name].js", // 主入口文件名
        chunkFileNames: "assets/[name].js", // 动态导入的 chunk 文件名
        assetFileNames: "assets/[name].[ext]", // 静态资源文件名
      },
    },
    minify: "terser",
    terserOptions: {
      compress: {
        drop_console: true, // 移除 console.log
        // drop_debugger: true, // 移除 debugger
      },
    },
  },
  plugins: [
    vue(),
    AutoImport({
      resolvers: [ElementPlusResolver(), VantResolver()],
    }),
    Components({
      resolvers: [ElementPlusResolver(), VantResolver()],
    }),
    // VitePWA({
    //   injectManifest: {
    //     swSrc: "./src/service-worker.js", // 确保这是你本地的 Service Worker 脚本路径
    //   },
    //   workbox: {
    //     maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
    //   },
    //   registerType: "autoUpdate",
    //   manifest: {
    //     name: "Flex.pub",
    //     short_name: "Flex",
    //     description: "Trade fast,Trade smart",
    //     theme_color: "#ffffff",
    //     icons: [
    //       {
    //         src: "/flex.png",
    //         sizes: "192x192",
    //         type: "image/png",
    //       },
    //       {
    //         src: "/flex.png",
    //         sizes: "512x512",
    //         type: "image/png",
    //       },
    //     ],
    //   },
    //   scope: "/",
    // }),
  ],
  resolve: {
    alias: {
      // buffer: "buffer",
      "@": "/src/",
      // crypto: "crypto-browserify",
      process: "process/browser",
      stream: "stream-browserify",
      zlib: "browserify-zlib",
      util: "util",
      web3: path.resolve(__dirname, "./node_modules/web3/dist/web3.min.js"),
    },
    extensions: [".vue", ".ts", ".js", "index.vue"],
  },
  css: {
    preprocessorOptions: {
      less: {},
    },
  },
});
