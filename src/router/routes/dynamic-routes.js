export const dynamicRoutes = [
  {
    path: 'personnelManagement',
    name: 'PersonnelManagement',
    component: () => import('../../views/admin/PersonalManagement.vue'),
    meta: {
      title: '人员管理',
      menuTitle: '人员管理',
      badge: '人',
      dynamic: true,
      requiresAuth: true,
    },
  },
  {
    path: 'projectManagement',
    name: 'ProjectManagement',
    component: () => import('../../views/project/ProjectManage.vue'),
    meta: {
      title: '项目管理',
      menuTitle: '项目管理',
      badge: '项',
      dynamic: true,
      requiresAuth: true,
    },
  },
  {
    path: 'taskManagement',
    name: 'TaskManagement',
    component: () => import('../../views/task/TaskManagement.vue'),
    meta: {
      title: '任务管理',
      menuTitle: '任务管理',
      badge: '任',
      dynamic: true,
      requiresAuth: true,
    },
  },
  {
    path: 'fileCollaboration',
    name: 'FileCollaboration',
    component: () => import('../../views/file/DocumentManagement.vue'),
    meta: {
      title: '文件协作',
      menuTitle: '文件协作',
      badge: '文',
      dynamic: true,
      requiresAuth: true,
    },
  },
  {
    path: 'workHourStatistics',
    name: 'WorkHourStatistics',
    component: () => import('../../views/work/Hours.vue'),
    meta: {
      title: '工时统计',
      menuTitle: '工时统计',
      badge: '工',
      dynamic: true,
      requiresAuth: true,
    },
  },
  {
    path: 'messageCenter',
    name: 'MessageCenter',
    component: () => import('../../views/information/Information.vue'),
    meta: {
      title: '消息中心',
      menuTitle: '消息中心',
      badge: '消',
      dynamic: true,
      requiresAuth: true,
    },
  },
]
