import { createApp } from "vue";
import "./style.css";
import jQuery from "jquery";
import "@/common/Css/style.less";
import "element-plus/dist/index.css";
import "@telegram-apps/telegram-ui/dist/styles.css";
import router from "@/router";
import axios from "axios";
import App from "./App.vue";
import { Buffer } from "buffer";
import i18n from "@/i18n";
import "vant/lib/index.css";
import VConsole from "vconsole";

// import TonClient from "tonweb";
// TonClient.Buffer = Buffer;
window.Buffer = Buffer;
globalThis.Buffer = Buffer;
import * as buffer from "buffer"; //引入buffer

// let vConsole = new Vconsole();
// export default vConsole;
if (typeof (window as any).Buffer === "undefined") {
  // 判断当前环境是否有Buffer对象
  (window as any).Buffer = buffer.Buffer; // Buffer对象不存在则创建导入的buffer
}

axios.interceptors.request.use((config) => {
  const timestamp = Math.floor(new Date().getTime() / 1000);
  config.headers["Authorization"] = localStorage.getItem("userInfo")
    ? JSON.parse(localStorage.getItem("userInfo")!).token
    : "";
  return config;
});
declare global {
  interface Window {
    $: JQueryStatic;
    jQuery: JQueryStatic;
  }
}
window.$ = window.jQuery = jQuery;
const app = createApp(App);
// const vconsole = new VConsole();
app.use(router);
app.use(i18n);
app.mount("#app");
