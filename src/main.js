import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import TargetIndicators from './views/TargetIndicators.vue'
import ManagementPlan from './views/ManagementPlan.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      redirect: '/target-indicators'
    },
    {
      path: '/target-indicators',
      name: 'TargetIndicators',
      component: TargetIndicators
    },
    {
      path: '/management-plan',
      name: 'ManagementPlan',
      component: ManagementPlan
    }
  ]
})

const app = createApp(App)
app.use(router)
app.mount('#app')