import { createRouter, RouteRecordRaw, createWebHistory } from "vue-router";

const routes: RouteRecordRaw[] = [
  // {
  //   path: "/",
  //   redirect: { name: "index" },
  // },
  {
    path: "/app",
    name: "app",
    component: () => import("@/App.vue"),
    meta: { keepAlive: true },
  },
  {
    path: "/:pathMatch(.*)*",
    redirect: "/app", // 所有其他路径都跳转到 /app
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes: routes,
});

export default router;
