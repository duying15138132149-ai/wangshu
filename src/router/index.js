import { createRouter, createWebHistory } from "vue-router";
import { dynamicRoutes } from "./routes/dynamic-routes";
import { staticRoutes } from "./routes/static-routes";

const router = createRouter({
  history: createWebHistory(),
  routes: staticRoutes,
  scrollBehavior() {
    return { top: 0 };
  },
});

const registeredDynamicRouteNames = new Set();

function collectRouteNames(routes, bucket = []) {
  routes.forEach((route) => {
    if (route.name) {
      bucket.push(route.name);
    }

    if (route.children?.length) {
      collectRouteNames(route.children, bucket);
    }
  });

  return bucket;
}

export function registerDynamicRoutes(routes = dynamicRoutes) {
  routes.forEach((route) => {
    if (route.name && router.hasRoute(route.name)) {
      return;
    }

    router.addRoute("Root", route);

    collectRouteNames([route]).forEach((name) => {
      registeredDynamicRouteNames.add(name);
    });
  });
}

export function removeDynamicRoutes() {
  registeredDynamicRouteNames.forEach((name) => {
    if (router.hasRoute(name)) {
      router.removeRoute(name);
    }
  });

  registeredDynamicRouteNames.clear();
}

export function setupRouter(app) {
  app.use(router);
}

export { dynamicRoutes, router, staticRoutes };

export default router;
