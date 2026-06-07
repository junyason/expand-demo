export default {
  path: "/production_view",
  meta: {
    title: "生产数据管理"
  },
  children: [
    {
      path: "/production_view",
      meta: {
        title: "产品加工"
      },
      children: [
        {
          path: "/production_view/proce_drawing_eltable_demo",
          component: () =>
            import(
              "@/views/production_view/proce_drawing_eltable_demo/index.vue"
            ),
          name: "Draw_Proce_eltable",
          meta: {
            keepAlive: true,
            title: "el-table图纸工艺"
          }
        },
        {
          path: "/production_view/proce_drawing_pure_demo",
          component: () =>
            import("@/views/production_view/proce_drawing_pure_demo/index.vue"),
          name: "Draw_Proce_pure",
          meta: {
            title: "pure图纸工艺"
          }
        }
      ]
    }
  ]
};
