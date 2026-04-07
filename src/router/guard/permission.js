import router from "@/router";
import { useMenuStore } from "../../store/menu";
import { dynamicRoutes } from "../routes/dynamic-routes";
import AppLayout from "../../layouts/AppLayout.vue";
//白名单
const whiteList = ["/login"];
router.beforeEach(async (to, from, next) => {
  const token = localStorage.getItem("token");
  const menuStore = useMenuStore();
  if (whiteList.includes(to.path)) {
    next();
    return;
  }
  if (!token) {
    next("/login");
    return;
  }
  if (token && menuStore.menuList.length === 0) {
    menuStore.setMenuList(dynamicRoutes);
    router.addRoute({
      path: "/",
      component: AppLayout,
      children: dynamicRoutes,
    });
    next({ ...to, replace: true });
    return;
  }

  next();
});

//路由守卫就是先取出之前存入localStorage里面的token,
// 然后判断token存不存在，然后如果token存在并且pinia里面的menuList为0，
// 就把动态路由存入pinia,然后重新添加动态路由,进行next()跳转放行
