// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'

// استيراد الصفحات من مجلد views
import Home from '../views/Home.vue'
import About from '../views/About.vue'
import ContactUs from '../views/ContactUs.vue'
import HealthCare from '../views/HealthCare.vue'
import News from '../views/News.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home,
  },
  {
    path: '/about',
    name: 'About',
    component: About,
  },
  {
    path: '/contact-us',
    name: 'ContactUs',
    component: ContactUs,
  },
  {
    path: '/healthcare',
    name: 'HealthCare',
    component: HealthCare,
  },
  {
    path: '/news',
    name: 'News',
    component: News,
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
