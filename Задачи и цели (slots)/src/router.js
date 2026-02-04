import { createRouter, createWebHashHistory } from 'vue-router'
import HomePage from './views/HomePage.vue'
import TodosPage from './views/TodosPage.vue'
import GoalsPage from './views/GoalsPage.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: HomePage
  },
  {
    path: '/todos',
    name: 'Todos',
    component: TodosPage
  },
  {
    path: '/goals',
    name: 'Goals',
    component: GoalsPage
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router