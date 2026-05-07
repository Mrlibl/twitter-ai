// vite.config.ts
import { defineConfig } from "file:///Users/climtinec/Desktop/vue/KLine/node_modules/vite/dist/node/index.js";
import vue from "file:///Users/climtinec/Desktop/vue/KLine/node_modules/@vitejs/plugin-vue/dist/index.mjs";
import AutoImport from "file:///Users/climtinec/Desktop/vue/KLine/node_modules/unplugin-auto-import/dist/vite.js";
import Components from "file:///Users/climtinec/Desktop/vue/KLine/node_modules/unplugin-vue-components/dist/vite.js";
import { ElementPlusResolver } from "file:///Users/climtinec/Desktop/vue/KLine/node_modules/unplugin-vue-components/dist/resolvers.js";
import { VantResolver } from "file:///Users/climtinec/Desktop/vue/KLine/node_modules/@vant/auto-import-resolver/dist/index.esm.mjs";
import path from "path";
var __vite_injected_original_dirname = "/Users/climtinec/Desktop/vue/KLine";
var vite_config_default = defineConfig({
  base: "https://dexshellweb.s3.eu-central-1.amazonaws.com/",
  // base: "https://s3.us-east-1.amazonaws.com/www.dexshell.org/", // pc
  build: {
    rollupOptions: {
      output: {
        entryFileNames: "assets/[name].js",
        // 主入口文件名
        chunkFileNames: "assets/[name].js",
        // 动态导入的 chunk 文件名
        assetFileNames: "assets/[name].[ext]"
        // 静态资源文件名
      }
    }
  },
  plugins: [
    vue(),
    AutoImport({
      resolvers: [ElementPlusResolver(), VantResolver()]
    }),
    Components({
      resolvers: [ElementPlusResolver(), VantResolver()]
    })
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
      web3: path.resolve(__vite_injected_original_dirname, "./node_modules/web3/dist/web3.min.js")
    },
    extensions: [".vue", ".ts", ".js", "index.vue"]
  },
  css: {
    preprocessorOptions: {
      less: {}
    }
  }
});
export {
  vite_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidml0ZS5jb25maWcudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCIvVXNlcnMvY2xpbXRpbmVjL0Rlc2t0b3AvdnVlL0tMaW5lXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ZpbGVuYW1lID0gXCIvVXNlcnMvY2xpbXRpbmVjL0Rlc2t0b3AvdnVlL0tMaW5lL3ZpdGUuY29uZmlnLnRzXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ltcG9ydF9tZXRhX3VybCA9IFwiZmlsZTovLy9Vc2Vycy9jbGltdGluZWMvRGVza3RvcC92dWUvS0xpbmUvdml0ZS5jb25maWcudHNcIjtpbXBvcnQgeyBkZWZpbmVDb25maWcgfSBmcm9tIFwidml0ZVwiO1xuaW1wb3J0IHZ1ZSBmcm9tIFwiQHZpdGVqcy9wbHVnaW4tdnVlXCI7XG5pbXBvcnQgQXV0b0ltcG9ydCBmcm9tIFwidW5wbHVnaW4tYXV0by1pbXBvcnQvdml0ZVwiO1xuaW1wb3J0IENvbXBvbmVudHMgZnJvbSBcInVucGx1Z2luLXZ1ZS1jb21wb25lbnRzL3ZpdGVcIjtcbmltcG9ydCB7IEVsZW1lbnRQbHVzUmVzb2x2ZXIgfSBmcm9tIFwidW5wbHVnaW4tdnVlLWNvbXBvbmVudHMvcmVzb2x2ZXJzXCI7XG5pbXBvcnQgeyBWYW50UmVzb2x2ZXIgfSBmcm9tIFwiQHZhbnQvYXV0by1pbXBvcnQtcmVzb2x2ZXJcIjtcbmltcG9ydCBwYXRoIGZyb20gXCJwYXRoXCI7XG4vLyBodHRwczovL3ZpdGVqcy5kZXYvY29uZmlnL1xuZXhwb3J0IGRlZmF1bHQgZGVmaW5lQ29uZmlnKHtcbiAgYmFzZTogXCJodHRwczovL2RleHNoZWxsd2ViLnMzLmV1LWNlbnRyYWwtMS5hbWF6b25hd3MuY29tL1wiLFxuICAvLyBiYXNlOiBcImh0dHBzOi8vczMudXMtZWFzdC0xLmFtYXpvbmF3cy5jb20vd3d3LmRleHNoZWxsLm9yZy9cIiwgLy8gcGNcbiAgYnVpbGQ6IHtcbiAgICByb2xsdXBPcHRpb25zOiB7XG4gICAgICBvdXRwdXQ6IHtcbiAgICAgICAgZW50cnlGaWxlTmFtZXM6IFwiYXNzZXRzL1tuYW1lXS5qc1wiLCAvLyBcdTRFM0JcdTUxNjVcdTUzRTNcdTY1ODdcdTRFRjZcdTU0MERcbiAgICAgICAgY2h1bmtGaWxlTmFtZXM6IFwiYXNzZXRzL1tuYW1lXS5qc1wiLCAvLyBcdTUyQThcdTYwMDFcdTVCRkNcdTUxNjVcdTc2ODQgY2h1bmsgXHU2NTg3XHU0RUY2XHU1NDBEXG4gICAgICAgIGFzc2V0RmlsZU5hbWVzOiBcImFzc2V0cy9bbmFtZV0uW2V4dF1cIiwgLy8gXHU5NzU5XHU2MDAxXHU4RDQ0XHU2RTkwXHU2NTg3XHU0RUY2XHU1NDBEXG4gICAgICB9LFxuICAgIH0sXG4gIH0sXG4gIHBsdWdpbnM6IFtcbiAgICB2dWUoKSxcbiAgICBBdXRvSW1wb3J0KHtcbiAgICAgIHJlc29sdmVyczogW0VsZW1lbnRQbHVzUmVzb2x2ZXIoKSwgVmFudFJlc29sdmVyKCldLFxuICAgIH0pLFxuICAgIENvbXBvbmVudHMoe1xuICAgICAgcmVzb2x2ZXJzOiBbRWxlbWVudFBsdXNSZXNvbHZlcigpLCBWYW50UmVzb2x2ZXIoKV0sXG4gICAgfSksXG4gIF0sXG4gIHJlc29sdmU6IHtcbiAgICBhbGlhczoge1xuICAgICAgLy8gYnVmZmVyOiBcImJ1ZmZlclwiLFxuICAgICAgXCJAXCI6IFwiL3NyYy9cIixcbiAgICAgIC8vIGNyeXB0bzogXCJjcnlwdG8tYnJvd3NlcmlmeVwiLFxuICAgICAgcHJvY2VzczogXCJwcm9jZXNzL2Jyb3dzZXJcIixcbiAgICAgIHN0cmVhbTogXCJzdHJlYW0tYnJvd3NlcmlmeVwiLFxuICAgICAgemxpYjogXCJicm93c2VyaWZ5LXpsaWJcIixcbiAgICAgIHV0aWw6IFwidXRpbFwiLFxuICAgICAgd2ViMzogcGF0aC5yZXNvbHZlKF9fZGlybmFtZSwgXCIuL25vZGVfbW9kdWxlcy93ZWIzL2Rpc3Qvd2ViMy5taW4uanNcIiksXG4gICAgfSxcbiAgICBleHRlbnNpb25zOiBbXCIudnVlXCIsIFwiLnRzXCIsIFwiLmpzXCIsIFwiaW5kZXgudnVlXCJdLFxuICB9LFxuICBjc3M6IHtcbiAgICBwcmVwcm9jZXNzb3JPcHRpb25zOiB7XG4gICAgICBsZXNzOiB7fSxcbiAgICB9LFxuICB9LFxufSk7XG4iXSwKICAibWFwcGluZ3MiOiAiO0FBQXdSLFNBQVMsb0JBQW9CO0FBQ3JULE9BQU8sU0FBUztBQUNoQixPQUFPLGdCQUFnQjtBQUN2QixPQUFPLGdCQUFnQjtBQUN2QixTQUFTLDJCQUEyQjtBQUNwQyxTQUFTLG9CQUFvQjtBQUM3QixPQUFPLFVBQVU7QUFOakIsSUFBTSxtQ0FBbUM7QUFRekMsSUFBTyxzQkFBUSxhQUFhO0FBQUEsRUFDMUIsTUFBTTtBQUFBO0FBQUEsRUFFTixPQUFPO0FBQUEsSUFDTCxlQUFlO0FBQUEsTUFDYixRQUFRO0FBQUEsUUFDTixnQkFBZ0I7QUFBQTtBQUFBLFFBQ2hCLGdCQUFnQjtBQUFBO0FBQUEsUUFDaEIsZ0JBQWdCO0FBQUE7QUFBQSxNQUNsQjtBQUFBLElBQ0Y7QUFBQSxFQUNGO0FBQUEsRUFDQSxTQUFTO0FBQUEsSUFDUCxJQUFJO0FBQUEsSUFDSixXQUFXO0FBQUEsTUFDVCxXQUFXLENBQUMsb0JBQW9CLEdBQUcsYUFBYSxDQUFDO0FBQUEsSUFDbkQsQ0FBQztBQUFBLElBQ0QsV0FBVztBQUFBLE1BQ1QsV0FBVyxDQUFDLG9CQUFvQixHQUFHLGFBQWEsQ0FBQztBQUFBLElBQ25ELENBQUM7QUFBQSxFQUNIO0FBQUEsRUFDQSxTQUFTO0FBQUEsSUFDUCxPQUFPO0FBQUE7QUFBQSxNQUVMLEtBQUs7QUFBQTtBQUFBLE1BRUwsU0FBUztBQUFBLE1BQ1QsUUFBUTtBQUFBLE1BQ1IsTUFBTTtBQUFBLE1BQ04sTUFBTTtBQUFBLE1BQ04sTUFBTSxLQUFLLFFBQVEsa0NBQVcsc0NBQXNDO0FBQUEsSUFDdEU7QUFBQSxJQUNBLFlBQVksQ0FBQyxRQUFRLE9BQU8sT0FBTyxXQUFXO0FBQUEsRUFDaEQ7QUFBQSxFQUNBLEtBQUs7QUFBQSxJQUNILHFCQUFxQjtBQUFBLE1BQ25CLE1BQU0sQ0FBQztBQUFBLElBQ1Q7QUFBQSxFQUNGO0FBQ0YsQ0FBQzsiLAogICJuYW1lcyI6IFtdCn0K
