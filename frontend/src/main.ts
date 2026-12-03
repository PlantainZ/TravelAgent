import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'


import Antd from 'ant-design-vue' // 1. 把整个 Ant Design 组件库搬进来
import 'ant-design-vue/dist/reset.css' // 2. 把 Ant Design 的样式搬进来

import App from './App.vue'
import Home from './views/Home/Home.vue'
import Login from '@/views/ItineraryDetail/00_Login/Login.vue'
import PsnlCnter from '@/views/ItineraryDetail/00_PsnlCnter/PsnlCnter.vue'
import TestRouter from './views/testRouter.vue'
import TestRouterComponent from './views/testRouterComponent.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    // 登录页：访问站点根路径（localhost:5173）时第一个显示的页面
    {
      path: '/',
      name: 'loginPage',
      component: Login
    },
    // 原首页：登录成功后跳转到这里（Home.vue）
    {
      path: '/home',
      name: 'homePage',
      component: Home
    },
    // 个人中心：登录成功后跳转到这里（PsnlCnter.vue）
    {
      path: '/PsnlCnter',
      name: 'PsnlCnter',
      component: PsnlCnter
    },
    // {
    //   path: '/result',
    //   name: 'Result',
    //   component: Result
    // },
    {
      path: '/testRouter',
      name: 'testRouter',
      component: TestRouter,
      children:[
        {
          path:'/Result',
          name:'Result',
          component:()=>import('./views/Result.vue')
        },
        {
          path:'/ItineraryOv',
          name:'ItineraryOv',
          component:()=>import('@/views/ItineraryDetail/01_Ov/ItineraryOv.vue')
        },
        {
          path:'/TicketRsvt',
          name:'TicketRsvt',
          component:()=>import('@/views/ItineraryDetail/02_Preparation/A_TicketReservation/TicketRsvt.vue')
        },
        {
          path:'/ItemList',
          name:'ItemList',
          component:()=>import('@/views/ItineraryDetail/02_Preparation/B_ItemList/ItemList.vue')
        },
        {
          path:'/TeamQA',
          name:'TeamQA',
          component:()=>import('./views/ItineraryDetail/05_TeamQA/teamQA.vue')
        },
        {
          path:'/TrvlEdit',
          name:'TrvlEdit',
          component:()=>import('./views/ItineraryDetail/06_TrvlEdit/trvlEdit.vue')
        },
          {
          path:'/MapShow',
          name:'MapShow',
          component:()=>import('./views/ItineraryDetail/07_MapShow/mapTest.vue')
        },
      ]
    },
    {
      path: '/testRouterComponent',
      name: 'testRouterComponent',
      component: TestRouterComponent
    },
  ],

  scrollBehavior(){
    return{ top:0 } // 切换页面时滚动到顶部
  }
})

const app = createApp(App)

app.use(router) // wow终于认识你了

app.use(Antd) // 3. 全局注册。告诉 Vue：“所有 Ant 组件，以后随便用”

app.mount('#app')

