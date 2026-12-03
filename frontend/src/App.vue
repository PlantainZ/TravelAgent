<template>
  <div id="app">
    <!--
      登录页全屏展示：不带顶部标题栏与底部栏，
      让雪花背景铺满整个视口、登录盒子真正居中。
      判断依据是当前路由名（登录页路由 name 为 loginPage）。
    -->
    <router-view v-if="isLoginPage" />

    <!-- 其余页面保留原有布局（顶部标题 + 内容 + 底部） -->
    <a-layout v-else style="min-height: 100vh">
      <a-layout-header style="background: #001529; padding: 0 50px">
        <div style="color: white; font-size: 24px; font-weight: bold">
          ❄ 夜静海涛三万里，月明飞锡下天风 <!--左上角的标题显示-->
        </div>
      </a-layout-header>

      <a-layout-content style="padding: 24px">
        <router-view />
      </a-layout-content>

      <a-layout-footer style="text-align: center">
        预祝偷猪大成功！ ©2026 Znn
      </a-layout-footer>
    </a-layout>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

// 是否处于登录页：登录页需要全屏，不套用顶部/底部布局
const isLoginPage = computed(() => route.name === 'loginPage')
</script>

<style>
#app {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial,
    'Noto Sans', sans-serif;
}

/* 全局样式重置 */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}
</style>
