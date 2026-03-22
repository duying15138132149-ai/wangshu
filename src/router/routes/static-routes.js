import AppLayout from '../../layouts/AppLayout.vue'

export const staticRoutes = [
  {
    path: '/',
    name: 'Root',
    component: AppLayout,
    redirect: '/personnelManagement',
    meta: {
      title: '望舒自学程序开发',
    },
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('../../views/login/LoginView.vue'),
    meta: {
      title: '登录',
      static: true,
      hidden: true,
    },
  },
  {
    path: '/404',
    name: 'NotFound',
    component: () => import('../../views/404/NotFoundView.vue'),
    meta: {
      title: '404',
      hidden: true,
    },
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/404',
    meta: {
      hidden: true,
    },
  },
]
